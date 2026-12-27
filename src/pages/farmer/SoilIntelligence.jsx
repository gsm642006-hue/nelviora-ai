
import { useEffect, useMemo, useState } from "react";
import {
  Sprout, MapPin, FlaskConical, Upload, FileText, Image as ImageIcon,
  X, CheckCircle2, AlertCircle, Activity, Droplets, Leaf, ArrowRight,
  History, Beaker, Info, Eye, ShieldCheck, ScanSearch, Pencil,
  Save, RefreshCw, Check, CircleHelp
} from "lucide-react";

import { useFarm } from "../../context/FarmContext";
import "../../App.css";

const STORAGE_KEY = "nelviora_soil_reports";

const demoParameters = [
  { id: "ph", name: "Soil pH", value: "7.2", unit: "", icon: FlaskConical },
  { id: "ec", name: "Electrical Conductivity", value: "0.42", unit: "dS/m", icon: Activity },
  { id: "nitrogen", name: "Nitrogen (N)", value: "245", unit: "kg/ha", icon: Sprout },
  { id: "phosphorus", name: "Phosphorus (P)", value: "18", unit: "kg/ha", icon: Leaf },
  { id: "potassium", name: "Potassium (K)", value: "210", unit: "kg/ha", icon: Beaker },
  { id: "organicCarbon", name: "Organic Carbon", value: "0.58", unit: "%", icon: Droplets },
];

function SoilIntelligence() {
  const { farms } = useFarm();

  const [selectedFarmId, setSelectedFarmId] = useState("");
  const [selectedFieldId, setSelectedFieldId] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [confirmedReport, setConfirmedReport] = useState(false);

  const [extractionStarted, setExtractionStarted] = useState(false);
  const [extractedValues, setExtractedValues] = useState([]);
  const [verificationComplete, setVerificationComplete] = useState(false);
  const [savedReportId, setSavedReportId] = useState(null);

  const [reports, setReports] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const selectedFarm = farms.find(
    farm => String(farm.id) === selectedFarmId
  );

  const fields = selectedFarm?.fields || [];

  const selectedField = fields.find(
    field => String(field.id) === selectedFieldId
  );

  const fieldReports = useMemo(
    () =>
      reports.filter(
        report =>
          String(report.farmId) === selectedFarmId &&
          String(report.fieldId) === selectedFieldId
      ),
    [reports, selectedFarmId, selectedFieldId]
  );

  const imagePreview = useMemo(() => {
    if (!selectedFile || !selectedFile.type.startsWith("image/")) {
      return null;
    }

    return URL.createObjectURL(selectedFile);
  }, [selectedFile]);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    setSelectedFieldId("");
    resetAnalysis();
  }, [selectedFarmId]);

  useEffect(() => {
    resetAnalysis();
  }, [selectedFieldId]);

  function resetAnalysis() {
    setSelectedFile(null);
    setFileError("");
    setConfirmedReport(false);
    setExtractionStarted(false);
    setExtractedValues([]);
    setVerificationComplete(false);
    setSavedReportId(null);
  }

  const handleFileChange = event => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setFileError("Please upload a PDF, JPG, PNG or WEBP file.");
      setSelectedFile(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setFileError("File size must be less than 10 MB.");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    setFileError("");
    setConfirmedReport(false);
    setExtractionStarted(false);
    setExtractedValues([]);
    setVerificationComplete(false);
    setSavedReportId(null);
  };

  const startDemoExtraction = () => {
    if (!selectedFarm || !selectedField || !selectedFile) {
      setFileError("Please select a farm, field and soil report first.");
      return;
    }

    if (!confirmedReport) {
      setFileError("Please confirm that this is a soil laboratory report.");
      return;
    }

    const values = demoParameters.map(parameter => ({
      ...parameter,
      confidence: "Demonstration",
      source: "Sample value",
    }));

    setExtractedValues(values);
    setExtractionStarted(true);
    setVerificationComplete(false);
    setSavedReportId(null);
    setFileError("");
  };

  const updateParameter = (id, newValue) => {
    setExtractedValues(previous =>
      previous.map(parameter =>
        parameter.id === id
          ? { ...parameter, value: newValue }
          : parameter
      )
    );

    setVerificationComplete(false);
    setSavedReportId(null);
  };

  const saveVerifiedReport = () => {
    if (!extractedValues.length) return;

    const hasInvalidValue = extractedValues.some(
      parameter =>
        parameter.value.trim() === "" ||
        !Number.isFinite(Number(parameter.value))
    );

    if (hasInvalidValue) {
      setFileError("Please enter a valid numerical value for every parameter.");
      return;
    }

    const newReport = {
      id: Date.now(),
      farmId: selectedFarm.id,
      farmName: selectedFarm.farmName,
      fieldId: selectedField.id,
      fieldName: selectedField.fieldName,
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      uploadedAt: new Date().toISOString(),
      analysisType: "Demonstration extraction",
      verificationStatus: "Farmer reviewed demo values",
      parameters: extractedValues.map(({ id, name, value, unit }) => ({
        id,
        name,
        value,
        unit,
      })),
    };

    setReports(previous => [newReport, ...previous]);
    setVerificationComplete(true);
    setSavedReportId(newReport.id);
    setFileError("");
  };

  const removeCurrentFile = () => {
    resetAnalysis();

    const input = document.getElementById("soil-report-file");
    if (input) input.value = "";
  };

  return (
    <div className="soil-page">

      {/* HERO */}
      <div className="soil-header">
        <div>
          <p className="soil-eyebrow">
            NELVIORA AI / SOIL INTELLIGENCE
          </p>
          <h1>Understand your soil.</h1>
          <p className="soil-header-description">
            Understand your soil. Improve your farming decisions.
            Explore soil reports and build healthier land for every season.
          </p>
        </div>

        <div className="soil-header-icon">
          <FlaskConical size={34} />
        </div>
      </div>

      {/* PROTOTYPE NOTICE */}
      <div className="soil-notice">
        <Info size={19} />
        <p>
          <strong>Prototype mode:</strong> Extraction values currently
          demonstrate the review workflow. They are not read from your file.
        </p>
      </div>

      {/* FARM SELECTION */}
      <section className="soil-selection-card">
        <div className="soil-section-heading">
          <div className="soil-section-icon">
            <MapPin size={21} />
          </div>
          <div>
            <h2>Select your agricultural land</h2>
            <p>
              Choose the exact field whose soil report you want to examine.
            </p>
          </div>
        </div>

        {farms.length === 0 ? (
          <div className="soil-empty-state">
            <Sprout size={34} />
            <h3>No registered farms found</h3>
            <p>
              Register a farm and add its fields before uploading a soil report.
            </p>
            <a href="/farmer/farm" className="soil-primary-link">
              Go to Farm Management <ArrowRight size={17} />
            </a>
          </div>
        ) : (
          <div className="soil-selection-grid">
            <div className="soil-input-group">
              <label htmlFor="soil-farm">Select Farm</label>
              <select
                id="soil-farm"
                value={selectedFarmId}
                onChange={event => setSelectedFarmId(event.target.value)}
              >
                <option value="">Choose a registered farm</option>
                {farms.map(farm => (
                  <option key={farm.id} value={farm.id}>
                    {farm.farmName} — {farm.location}
                  </option>
                ))}
              </select>
            </div>

            <div className="soil-input-group">
              <label htmlFor="soil-field">Select Field</label>
              <select
                id="soil-field"
                value={selectedFieldId}
                onChange={event => setSelectedFieldId(event.target.value)}
                disabled={!selectedFarm || fields.length === 0}
              >
                <option value="">
                  {!selectedFarm
                    ? "Select a farm first"
                    : fields.length === 0
                      ? "No fields in this farm"
                      : "Choose a field"}
                </option>
                {fields.map(field => (
                  <option key={field.id} value={field.id}>
                    {field.fieldName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {selectedField && (
          <div className="soil-field-summary">
            <div>
              <span>Selected field</span>
              <strong>{selectedField.fieldName}</strong>
            </div>
            <div>
              <span>Land area</span>
              <strong>{selectedField.fieldArea} acres</strong>
            </div>
            <div>
              <span>Soil type</span>
              <strong>{selectedField.soilType}</strong>
            </div>
            <div>
              <span>Current crop</span>
              <strong>{selectedField.currentCrop}</strong>
            </div>
          </div>
        )}
      </section>

      {/* UPLOAD */}
      <section className="soil-upload-card">
        <div className="soil-section-heading">
          <div className="soil-section-icon upload">
            <Upload size={21} />
          </div>
          <div>
            <h2>Upload soil health report</h2>
            <p>
              Upload a report from your soil testing laboratory.
              Supported formats: PDF, JPG, PNG and WEBP.
            </p>
          </div>
        </div>

        <label
          className={`soil-dropzone ${selectedFile ? "has-file" : ""}`}
          htmlFor="soil-report-file"
        >
          <input
            id="soil-report-file"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            hidden
            disabled={!selectedField}
          />

          {selectedFile ? (
            <div className="soil-selected-file">
              <div className="soil-file-icon">
                {selectedFile.type === "application/pdf"
                  ? <FileText size={27} />
                  : <ImageIcon size={27} />}
              </div>
              <div className="soil-file-info">
                <strong>{selectedFile.name}</strong>
                <span>
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · Ready for review
                </span>
              </div>
              <button
                type="button"
                className="soil-remove-file"
                onClick={event => {
                  event.preventDefault();
                  event.stopPropagation();
                  removeCurrentFile();
                }}
                aria-label="Remove selected file"
              >
                <X size={19} />
              </button>
            </div>
          ) : (
            <>
              <div className="soil-upload-icon">
                <Upload size={30} />
              </div>
              <h3>Drop your soil report here</h3>
              <p>or click to browse files from your device</p>
              <span className="soil-browse-button">
                Choose Soil Report
              </span>
              <small>Maximum file size: 10 MB</small>
            </>
          )}
        </label>

        {imagePreview && (
          <div className="soil-image-preview">
            <div className="soil-preview-heading">
              <Eye size={17} />
              <strong>Uploaded image preview</strong>
            </div>
            <img src={imagePreview} alt="Uploaded document preview" />
          </div>
        )}

        {selectedFile?.type === "application/pdf" && (
          <div className="soil-pdf-preview">
            <FileText size={22} />
            <div>
              <strong>PDF document selected</strong>
              <span>
                Your document is ready for the extraction workflow.
              </span>
            </div>
          </div>
        )}

        {!selectedField && (
          <p className="soil-helper-text">
            Select a farm and field to enable report upload.
          </p>
        )}

        {selectedFile && (
          <label className="soil-confirmation">
            <input
              type="checkbox"
              checked={confirmedReport}
              onChange={event => setConfirmedReport(event.target.checked)}
            />
            <span><ShieldCheck size={19} /></span>
            <div>
              <strong>This is a soil laboratory report</strong>
              <small>
                I confirm that the uploaded document contains soil testing
                information for the selected field.
              </small>
            </div>
          </label>
        )}

        {fileError && (
          <p className="soil-error">
            <AlertCircle size={17} /> {fileError}
          </p>
        )}

        <button
          className="soil-analyze-button"
          type="button"
          onClick={startDemoExtraction}
          disabled={!selectedFile || !selectedField || !confirmedReport}
        >
          <ScanSearch size={19} />
          Start extraction preview
          <ArrowRight size={18} />
        </button>

        <p className="soil-demo-helper">
          Demonstration only: this action does not read the uploaded document.
        </p>
      </section>

      {/* EXTRACTION AND VERIFICATION */}
      {extractionStarted && (
        <section className="soil-verification-section">

          <div className="soil-result-heading">
            <div>
              <p className="soil-eyebrow">DOCUMENT EXTRACTION / STEP 02</p>
              <h2>Review your soil parameters</h2>
              <p>
                Check each value carefully before saving the report.
                You can edit the values below.
              </p>
            </div>
            <span className="soil-demo-badge">Sample extraction</span>
          </div>

          <div className="soil-demo-warning">
            <AlertCircle size={19} />
            <p>
              These values are demonstration data, not extracted from your
              document. The actual OCR engine will be integrated later.
            </p>
          </div>

          <div className="soil-verification-guide">
            <div className="soil-guide-icon">
              <Pencil size={21} />
            </div>
            <div>
              <strong>Verify before saving</strong>
              <p>
                Compare these sample values with your laboratory report.
                Edit them to test how the verification process works.
              </p>
            </div>
          </div>

          <div className="soil-extraction-table-wrapper">
            <table className="soil-extraction-table">
              <thead>
                <tr>
                  <th>Soil parameter</th>
                  <th>Value</th>
                  <th>Unit</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {extractedValues.map(parameter => {
                  const Icon = parameter.icon;

                  return (
                    <tr key={parameter.id}>
                      <td>
                        <div className="soil-extraction-name">
                          <span><Icon size={18} /></span>
                          <strong>{parameter.name}</strong>
                        </div>
                      </td>
                      <td>
                        <input
                          className="soil-value-input"
                          type="number"
                          step="any"
                          value={parameter.value}
                          onChange={event =>
                            updateParameter(parameter.id, event.target.value)
                          }
                          aria-label={`${parameter.name} value`}
                        />
                      </td>
                      <td>{parameter.unit || "—"}</td>
                      <td>
                        <span className="soil-source-label">
                          {parameter.source}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="soil-verification-actions">
            <div className="soil-verification-note">
              <CircleHelp size={18} />
              <span>
                Check values and units against the original laboratory report.
              </span>
            </div>

            <button
              type="button"
              className="soil-analyze-button"
              onClick={saveVerifiedReport}
            >
              <Save size={18} />
              Save reviewed values
              <ArrowRight size={18} />
            </button>
          </div>

          {verificationComplete && (
            <div className="soil-verification-success">
              <CheckCircle2 size={22} />
              <div>
                <strong>Demonstration values saved successfully!</strong>
                <p>
                  This record is associated with {selectedField.fieldName}.
                  It is not an actual OCR-verified soil report.
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* REPORT HISTORY */}
      <section className="soil-history-section">
        <div className="soil-section-heading">
          <div className="soil-section-icon history">
            <History size={21} />
          </div>
          <div>
            <h2>Soil report history</h2>
            <p>
              Previously uploaded report records for the selected field.
            </p>
          </div>
        </div>

        {!selectedField ? (
          <p className="soil-history-empty">
            Select a farm and field to view its report history.
          </p>
        ) : fieldReports.length === 0 ? (
          <div className="soil-history-empty">
            <FileText size={27} />
            <p>No soil reports have been recorded for this field yet.</p>
          </div>
        ) : (
          <div className="soil-report-list">
            {fieldReports.map(report => (
              <div className="soil-report-row" key={report.id}>
                <div className="soil-report-file-icon">
                  <FileText size={23} />
                </div>
                <div className="soil-report-details">
                  <strong>{report.fileName}</strong>
                  <span>{report.farmName} / {report.fieldName}</span>
                  <small>
                    {new Date(report.uploadedAt).toLocaleString()}
                  </small>
                  {report.parameters && (
                    <small>
                      {report.parameters.length} saved parameters
                    </small>
                  )}
                </div>
                <span className="soil-demo-badge">Demo record</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <div className="soil-footer-note">
        <CheckCircle2 size={19} />
        <p>
          Every soil report will be connected to its own field.
          This creates the foundation for NELVIORA AI's long-term
          Farm Memory and season-to-season soil comparisons.
        </p>
      </div>

    </div>
  );
}

export default SoilIntelligence;