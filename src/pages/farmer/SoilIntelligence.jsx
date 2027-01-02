
import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  FileText,
  FlaskConical,
  Info,
  Leaf,
  LoaderCircle,
  Save,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useFarm } from "../../context/FarmContext";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

const STORAGE_KEY = "nelviora_soil_reports";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const SOIL_PARAMETERS = [
  {
    key: "ph",
    label: "Soil pH",
    aliases: ["soil ph", "ph value", "ph"],
    unit: "",
    placeholder: "e.g. 6.5",
  },
  {
    key: "ec",
    label: "Electrical Conductivity (EC)",
    aliases: ["electrical conductivity", "soil ec", "ec"],
    unit: "dS/m",
    placeholder: "e.g. 0.68",
  },
  {
    key: "nitrogen",
    label: "Available Nitrogen",
    aliases: ["available nitrogen", "nitrogen", "n value"],
    unit: "kg/ha",
    placeholder: "e.g. 218",
  },
  {
    key: "phosphorus",
    label: "Available Phosphorus",
    aliases: [
      "available phosphorus",
      "phosphorus",
      "phosphorous",
      "phosphate",
      "p value",
    ],
    unit: "kg/ha",
    placeholder: "e.g. 22",
  },
  {
    key: "potassium",
    label: "Available Potassium",
    aliases: ["available potassium", "potassium", "potash", "k value"],
    unit: "kg/ha",
    placeholder: "e.g. 185",
  },
  {
    key: "organicCarbon",
    label: "Organic Carbon",
    aliases: ["organic carbon", "organic matter carbon", "oc"],
    unit: "%",
    placeholder: "e.g. 0.72",
  },
];

const DEMO_INDICATORS = [
  "simulated data",
  "not a real laboratory report",
  "demonstration user",
  "demo lab",
  "example only",
  "test document",
  "created for software testing",
];

function readSavedReports() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Could not load soil reports:", error);
    return [];
  }
}

function createEmptyParameters() {
  return SOIL_PARAMETERS.map((parameter) => ({
    ...parameter,
    value: "",
    extracted: false,
  }));
}

function isDemoDocument(text) {
  const normalized = text.toLowerCase();
  return DEMO_INDICATORS.some((indicator) =>
    normalized.includes(indicator)
  );
}

function normalizeText(text) {
  return text
    .replace(/\u00a0/g, " ")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function extractValueFromText(text, parameter) {
  const normalized = normalizeText(text).toLowerCase();

  for (const alias of parameter.aliases) {
    const escapedAlias = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const patterns = [
      new RegExp(
        `${escapedAlias}\\s*[:=\\-]?\\s*([<>]?\\s*\\d+(?:\\.\\d+)?)`,
        "i"
      ),
      new RegExp(
        `([<>]?\\s*\\d+(?:\\.\\d+)?)\\s*${escapedAlias}`,
        "i"
      ),
    ];

    for (const pattern of patterns) {
      const match = normalized.match(pattern);

      if (match?.[1]) {
        const value = match[1].replace(/[<> ]/g, "");
        if (value !== "" && Number.isFinite(Number(value))) {
          return value;
        }
      }
    }
  }

  return "";
}

async function extractPdfText(file) {
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
  }).promise;

  let fullText = "";

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();

    const lines = {};

    content.items.forEach((item) => {
      if (!item.str || !item.str.trim()) return;

      const y = Math.round(item.transform?.[5] || 0);
      if (!lines[y]) lines[y] = [];

      lines[y].push({
        x: item.transform?.[4] || 0,
        text: item.str,
      });
    });

    const pageText = Object.keys(lines)
      .sort((a, b) => Number(b) - Number(a))
      .map((y) =>
        lines[y]
          .sort((a, b) => a.x - b.x)
          .map((item) => item.text)
          .join(" ")
      )
      .join("\n");

    fullText += `\n${pageText}`;
  }

  return fullText.trim();
}

function extractParameters(text) {
  const lines = text.split(/\n+/).map(normalizeText).filter(Boolean);

  return SOIL_PARAMETERS.map((parameter) => {
    let value = "";

    // First try matching a complete line.
    for (const line of lines) {
      value = extractValueFromText(line, parameter);
      if (value !== "") break;
    }

    // Then try the complete extracted document.
    if (value === "") {
      value = extractValueFromText(text, parameter);
    }

    return {
      ...parameter,
      value,
      extracted: value !== "",
    };
  });
}

function formatDate(date) {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getValidParameterCount(parameters = []) {
  return parameters.filter(
    (parameter) =>
      parameter.value !== "" &&
      Number.isFinite(Number(parameter.value))
  ).length;
}

function SoilIntelligence() {
  const { farms } = useFarm();

  const [selectedFarmId, setSelectedFarmId] = useState("");
  const [selectedFieldId, setSelectedFieldId] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const [parameters, setParameters] = useState(createEmptyParameters);
  const [reports, setReports] = useState(readSavedReports);

  const [extractedText, setExtractedText] = useState("");
  const [documentIsDemo, setDocumentIsDemo] = useState(false);

  const [showReview, setShowReview] = useState(false);
  const [verifiedByFarmer, setVerifiedByFarmer] = useState(false);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  
const selectedFarm = useMemo(
  () =>
    farms.find(
      (farm) => String(farm.id) === String(selectedFarmId)
    ) || null,
  [farms, selectedFarmId]
);

  const fields = useMemo(
    () => selectedFarm?.fields || [],
    [selectedFarm]
  );

  
const selectedField = useMemo(
  () =>
    fields.find(
      (field) => String(field.id) === String(selectedFieldId)
    ) || null,
  [fields, selectedFieldId]
);


  
const fieldReports = useMemo(
  () =>
    reports.filter(
      (report) =>
        String(report.farmId) === String(selectedFarmId) &&
        String(report.fieldId) === String(selectedFieldId)
    ),
  [reports, selectedFarmId, selectedFieldId]
);


  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    } catch (storageError) {
      console.error("Could not save soil reports:", storageError);
      setError("Unable to save report history in this browser.");
    }
  }, [reports]);

  useEffect(() => {
    setSelectedFieldId("");
    resetUpload();
  }, [selectedFarmId]);

  function resetUpload() {
    setSelectedFile(null);
    setParameters(createEmptyParameters());
    setExtractedText("");
    setDocumentIsDemo(false);
    setShowReview(false);
    setVerifiedByFarmer(false);
    setError("");
    setSuccess("");
  }

  function handleFarmChange(event) {
    setSelectedFarmId(event.target.value);
  }

  function handleFieldChange(event) {
    setSelectedFieldId(event.target.value);
    resetUpload();
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    resetUpload();

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError(
        "Please upload a PDF soil report. Image-based OCR will be added in a later stage."
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("The PDF is larger than 10 MB. Please upload a smaller file.");
      return;
    }

    if (file.size === 0) {
      setError("This file appears to be empty.");
      return;
    }

    setSelectedFile(file);
  }

  async function handleExtract() {
    if (!selectedFarm || !selectedField) {
      setError("Please select a farm and field first.");
      return;
    }

    if (!selectedFile) {
      setError("Please upload a soil report PDF first.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const text = await extractPdfText(selectedFile);

      if (!text.trim()) {
        throw new Error(
          "No selectable text was found. This PDF may be a scanned image. OCR support is not connected yet."
        );
      }

      const extracted = extractParameters(text);
      const demo = isDemoDocument(text);

      setExtractedText(text);
      setParameters(extracted);
      setDocumentIsDemo(demo);
      setShowReview(true);
      setVerifiedByFarmer(false);

      const foundCount = getValidParameterCount(extracted);

      if (foundCount === 0) {
        setError(
          "The PDF text was read, but none of the supported soil parameters could be identified. Please enter values manually after checking your report."
        );
      } else {
        setSuccess(
          `${foundCount} of ${SOIL_PARAMETERS.length} soil parameters were identified. Please review every value before saving.`
        );
      }
    } catch (extractError) {
      console.error("Soil report extraction failed:", extractError);
      setError(
        extractError.message ||
          "Could not read this PDF. Please check the file and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleParameterChange(key, value) {
    setParameters((current) =>
      current.map((parameter) =>
        parameter.key === key
          ? { ...parameter, value, extracted: false }
          : parameter
      )
    );
  }

  function saveVerifiedReport() {
    if (!selectedFarm || !selectedField || !selectedFile) {
      setError("Farm, field and report file details are required.");
      return;
    }

    const validParameters = getValidParameterCount(parameters);

    if (validParameters === 0) {
      setError("Enter at least one valid soil parameter before saving.");
      return;
    }

    if (!verifiedByFarmer) {
      setError(
        "Please confirm that you have reviewed the extracted values against your soil report."
      );
      return;
    }

    setSaving(true);
    setError("");

    const report = {
      id: crypto.randomUUID(),
      farmId: selectedFarm.id,
      farmName: selectedFarm.farmName,
      fieldId: selectedField.id,
      fieldName: selectedField.fieldName,
      fieldArea: selectedField.fieldArea,
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      createdAt: new Date().toISOString(),
      analysisType: "PDF text extraction",
      verificationStatus: "Farmer reviewed",
      documentClassification: documentIsDemo
        ? "Demonstration document"
        : "Unverified laboratory document",
      isDemo: documentIsDemo,

      // Reports remain ineligible until laboratory authenticity
      // and soil values have been independently validated.
      recommendationsEligible: false,

      parameters: parameters.map((parameter) => ({
        key: parameter.key,
        label: parameter.label,
        value: parameter.value.trim(),
        unit: parameter.unit,
      })),
    };

    setReports((current) => [report, ...current]);
    setSuccess("Soil report values saved successfully.");

    setSelectedFile(null);
    setParameters(createEmptyParameters());
    setExtractedText("");
    setDocumentIsDemo(false);
    setShowReview(false);
    setVerifiedByFarmer(false);
    setSaving(false);
  }

  function deleteReport(reportId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this saved soil report?"
    );

    if (!confirmed) return;

    setReports((current) =>
      current.filter((report) => report.id !== reportId)
    );
  }

  return (
    <main className="soil-page">
      <section className="soil-hero">
        <div className="soil-hero-content">
          <div className="soil-eyebrow">
            <Leaf size={16} />
            NELVIORA AI / SOIL INTELLIGENCE
          </div>

          <h1>Understand your soil.</h1>

          <p>
            Upload your soil report, review its values and build a reliable
            soil record for every field.
          </p>

          <div className="soil-hero-note">
            <ShieldCheck size={17} />
            <span>
              Your report values are saved against the selected field.
            </span>
          </div>
        </div>

        <div className="soil-hero-visual">
          <div className="soil-hero-icon">
            <FlaskConical size={48} />
          </div>
          <span>Healthy soil, informed decisions.</span>
        </div>
      </section>

      <section className="soil-workspace">
        <div className="soil-section-heading">
          <div>
            <span className="soil-section-kicker">STEP 01</span>
            <h2>Select your agricultural land</h2>
            <p>
              Choose the exact farm and field associated with this soil report.
            </p>
          </div>
        </div>

        {farms.length === 0 ? (
          <div className="soil-empty-state">
            <AlertCircle size={25} />
            <div>
              <strong>No farms registered yet</strong>
              <p>
                Add a farm and at least one field in Farm Management before
                uploading a soil report.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="soil-selection-grid">
              <div className="soil-form-group">
                <label htmlFor="soil-farm">Select farm</label>
                <select
                  id="soil-farm"
                  value={selectedFarmId}
                  onChange={handleFarmChange}
                >
                  <option value="">Choose a registered farm</option>
                  {farms.map((farm) => (
                    <option key={farm.id} value={farm.id}>
                      {farm.farmName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="soil-form-group">
                <label htmlFor="soil-field">Select field</label>
                <select
                  id="soil-field"
                  value={selectedFieldId}
                  onChange={handleFieldChange}
                  disabled={!selectedFarm || fields.length === 0}
                >
                  <option value="">Choose a field</option>
                  {fields.map((field) => (
                    <option key={field.id} value={field.id}>
                      {field.fieldName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedFarm && fields.length === 0 && (
              <div className="soil-inline-info">
                This farm does not have any fields yet. Add a field in Farm
                Management.
              </div>
            )}

            {selectedFarm && selectedField && (
              <div className="soil-selected-land">
                <div>
                  <span>Selected farm</span>
                  <strong>{selectedFarm.farmName}</strong>
                </div>

                <div>
                  <span>Selected field</span>
                  <strong>{selectedField.fieldName}</strong>
                </div>

                <div>
                  <span>Area</span>
                  <strong>
                    {selectedField.fieldArea
                      ? `${selectedField.fieldArea} acres`
                      : "Not specified"}
                  </strong>
                </div>

                <div>
                  <span>Current crop</span>
                  <strong>{selectedField.currentCrop || "Not specified"}</strong>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      <section className="soil-workspace">
        <div className="soil-section-heading">
          <div>
            <span className="soil-section-kicker">STEP 02</span>
            <h2>Upload your soil report</h2>
            <p>
              Upload a PDF issued by a soil testing laboratory.
            </p>
          </div>
        </div>

        <label
          className={`soil-upload-box ${
            !selectedField ? "soil-upload-disabled" : ""
          }`}
          htmlFor="soil-file"
        >
          <div className="soil-upload-icon">
            <UploadCloud size={31} />
          </div>

          <strong>Choose your soil report</strong>

          <span>
            Click to browse and select a PDF from your device.
          </span>

          <small>PDF only · Maximum file size 10 MB</small>

          <input
            id="soil-file"
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            disabled={!selectedField}
            hidden
          />
        </label>

        {selectedFile && (
          <div className="soil-file-preview">
            <div className="soil-file-icon">
              <FileText size={22} />
            </div>

            <div className="soil-file-info">
              <strong>{selectedFile.name}</strong>
              <span>
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
              </span>
            </div>

            <button
              type="button"
              className="soil-icon-button"
              onClick={resetUpload}
              aria-label="Remove selected file"
            >
              <X size={19} />
            </button>
          </div>
        )}

        <div className="soil-extraction-note">
          <Info size={18} />
          <p>
            Text extraction works with PDFs containing selectable text. Scanned
            PDFs and image reports need OCR, which is not connected yet.
          </p>
        </div>

        <button
          type="button"
          className="soil-primary-button"
          onClick={handleExtract}
          disabled={!selectedFile || !selectedField || loading}
        >
          {loading ? (
            <>
              <LoaderCircle className="soil-spin" size={18} />
              Extracting report...
            </>
          ) : (
            <>
              <FlaskConical size={18} />
              Extract soil parameters
            </>
          )}
        </button>
      </section>

      {error && (
        <div className="soil-alert soil-alert-error">
          <AlertCircle size={19} />
          <span>{error}</span>
          <button type="button" onClick={() => setError("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {success && (
        <div className="soil-alert soil-alert-success">
          <CheckCircle2 size={19} />
          <span>{success}</span>
          <button type="button" onClick={() => setSuccess("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {showReview && (
        <section className="soil-workspace soil-review-section">
          <div className="soil-section-heading">
            <div>
              <span className="soil-section-kicker">STEP 03</span>
              <h2>Review extracted soil values</h2>
              <p>
                Check each value against the original laboratory report.
                Correct any mistakes before saving.
              </p>
            </div>
          </div>

          {documentIsDemo && (
            <div className="soil-demo-warning">
              <AlertCircle size={21} />
              <div>
                <strong>Demonstration document detected</strong>
                <p>
                  This report contains sample or simulated data. Its values
                  are for software testing only and cannot be used for real
                  farming decisions or crop recommendations.
                </p>
              </div>
            </div>
          )}

          <div className="soil-review-table">
            <div className="soil-review-table-header">
              <span>Soil parameter</span>
              <span>Extracted / corrected value</span>
              <span>Unit</span>
            </div>

            {parameters.map((parameter) => (
              <div className="soil-review-row" key={parameter.key}>
                <div className="soil-parameter-name">
                  <strong>{parameter.label}</strong>
                  <small>
                    {parameter.extracted
                      ? "Found in PDF"
                      : parameter.value
                        ? "Manually entered"
                        : "Not found in PDF"}
                  </small>
                </div>

                <input
                  type="number"
                  step="any"
                  value={parameter.value}
                  placeholder={parameter.placeholder}
                  onChange={(event) =>
                    handleParameterChange(parameter.key, event.target.value)
                  }
                />

                <span className="soil-unit">{parameter.unit || "—"}</span>
              </div>
            ))}
          </div>

          <div className="soil-verification-box">
            <label>
              <input
                type="checkbox"
                checked={verifiedByFarmer}
                onChange={(event) =>
                  setVerifiedByFarmer(event.target.checked)
                }
              />
              <span>
                I have compared these values with my original soil report and
                reviewed the entered information.
              </span>
            </label>
          </div>

          <div className="soil-review-actions">
            <button
              type="button"
              className="soil-secondary-button"
              onClick={resetUpload}
            >
              <ArrowLeft size={17} />
              Start again
            </button>

            <button
              type="button"
              className="soil-primary-button"
              onClick={saveVerifiedReport}
              disabled={saving || !verifiedByFarmer}
            >
              <Save size={18} />
              {saving ? "Saving..." : "Save soil report"}
            </button>
          </div>
        </section>
      )}

      <section className="soil-workspace">
        <div className="soil-section-heading soil-history-heading">
          <div>
            <span className="soil-section-kicker">FIELD MEMORY</span>
            <h2>Soil report history</h2>
            <p>
              Previously saved reports for the selected field.
            </p>
          </div>

          <div className="soil-history-count">
            {fieldReports.length} {fieldReports.length === 1 ? "report" : "reports"}
          </div>
        </div>

        {!selectedFarm || !selectedField ? (
          <div className="soil-history-empty">
            Select a farm and field above to view its soil report history.
          </div>
        ) : fieldReports.length === 0 ? (
          <div className="soil-history-empty">
            <FileText size={29} />
            <strong>No soil reports saved for this field</strong>
            <span>
              Upload and save a soil report to start building this field's
              soil history.
            </span>
          </div>
        ) : (
          <div className="soil-history-list">
            {fieldReports.map((report) => (
              <article className="soil-history-card" key={report.id}>
                <div className="soil-history-top">
                  <div className="soil-history-file-icon">
                    <FileText size={22} />
                  </div>

                  <div className="soil-history-details">
                    <strong>{report.fileName}</strong>
                    <span>{formatDate(report.createdAt)}</span>
                    <span>
                      {getValidParameterCount(report.parameters)} of{" "}
                      {SOIL_PARAMETERS.length} parameters saved
                    </span>

                    <div className="soil-history-statuses">
                      <span
                        className={
                          report.isDemo
                            ? "soil-status-demo"
                            : "soil-status-unverified"
                        }
                      >
                        {report.isDemo
                          ? "Demonstration data"
                          : "Laboratory authenticity not verified"}
                      </span>

                      <span className="soil-status-ineligible">
                        Not eligible for crop recommendations
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="soil-icon-button"
                    onClick={() => deleteReport(report.id)}
                    aria-label="Delete soil report"
                    title="Delete report"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="soil-saved-values">
                  <strong>Saved soil parameters</strong>

                  <div className="soil-saved-values-grid">
                    {(report.parameters || []).map((parameter) => (
                      <div key={parameter.key}>
                        <span>{parameter.label}</span>
                        <strong>
                          {parameter.value !== ""
                            ? `${parameter.value} ${parameter.unit}`.trim()
                            : "Not provided"}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="soil-footer-note">
        <ShieldCheck size={18} />
        <p>
          <strong>Data accuracy matters.</strong> Extracted values must be
          checked against the original laboratory report. Saving a report does
          not certify its authenticity or make it suitable for agronomic
          recommendations.
        </p>
      </div>
    </main>
  );
}

export default SoilIntelligence;
