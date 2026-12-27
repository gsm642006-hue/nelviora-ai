
import { useState } from "react";
import { useFarm } from "../../context/FarmContext";
import {
  Sprout,
  MapPin,
  Plus,
  X,
  Tractor,
  Droplets,
  LandPlot,
  Leaf,
  ArrowLeft,
  ChevronRight,
  Save,
  Wheat,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../App.css";

const initialFarmForm = {
  farmName: "",
  location: "",
  totalArea: "",
};

const initialFieldForm = {
  fieldName: "",
  fieldArea: "",
  soilType: "",
  irrigation: "",
  waterAvailability: "",
  currentCrop: "",
};

function FarmManagement() {
  const { farms, setFarms } = useFarm(); 
  const [selectedFarmId, setSelectedFarmId] = useState(null);

  const [showFarmForm, setShowFarmForm] = useState(false);
  const [showFieldForm, setShowFieldForm] = useState(false);

  const [farmForm, setFarmForm] = useState(initialFarmForm);
  const [fieldForm, setFieldForm] = useState(initialFieldForm);
  const [formError, setFormError] = useState("");

  const selectedFarm = farms.find(
    (farm) => farm.id === selectedFarmId
  );

  const totalArea = farms.reduce(
    (sum, farm) => sum + Number(farm.totalArea),
    0
  );

  const totalFields = farms.reduce(
    (sum, farm) => sum + farm.fields.length,
    0
  );

  const usedArea = selectedFarm
    ? selectedFarm.fields.reduce(
        (sum, field) => sum + Number(field.fieldArea),
        0
      )
    : 0;

  const remainingArea = selectedFarm
    ? Math.max(0, Number(selectedFarm.totalArea) - usedArea)
    : 0;

  const handleFarmChange = (e) => {
    setFarmForm({
      ...farmForm,
      [e.target.name]: e.target.value,
    });
    setFormError("");
  };

  const handleFieldChange = (e) => {
    setFieldForm({
      ...fieldForm,
      [e.target.name]: e.target.value,
    });
    setFormError("");
  };

  const addFarm = (e) => {
    e.preventDefault();

    const area = Number(farmForm.totalArea);

    if (!farmForm.farmName.trim() || !farmForm.location.trim() || area <= 0) {
      setFormError("Please enter valid farm details.");
      return;
    }

    const newFarm = {
      id: Date.now(),
      farmName: farmForm.farmName.trim(),
      location: farmForm.location.trim(),
      totalArea: area,
      fields: [],
    };

    setFarms((previous) => [...previous, newFarm]);
    setSelectedFarmId(newFarm.id);
    setFarmForm(initialFarmForm);
    setShowFarmForm(false);
    setFormError("");
  };

  const addField = (e) => {
    e.preventDefault();

    if (!selectedFarm) return;

    const area = Number(fieldForm.fieldArea);

    if (
      !fieldForm.fieldName.trim() ||
      !fieldForm.soilType ||
      !fieldForm.irrigation ||
      !fieldForm.waterAvailability ||
      !fieldForm.currentCrop ||
      area <= 0
    ) {
      setFormError("Please complete all required field details.");
      return;
    }

    if (area > remainingArea) {
      setFormError(
        `Only ${remainingArea.toFixed(2)} acres are available in this farm.`
      );
      return;
    }

    const newField = {
      id: Date.now(),
      ...fieldForm,
      fieldName: fieldForm.fieldName.trim(),
      fieldArea: area,
    };

    setFarms((previous) =>
      previous.map((farm) =>
        farm.id === selectedFarmId
          ? { ...farm, fields: [...farm.fields, newField] }
          : farm
      )
    );

    setFieldForm(initialFieldForm);
    setShowFieldForm(false);
    setFormError("");
  };

  const deleteField = (fieldId) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this field?"
    );

    if (!confirmed) return;

    setFarms((previous) =>
      previous.map((farm) =>
        farm.id === selectedFarmId
          ? {
              ...farm,
              fields: farm.fields.filter(
                (field) => field.id !== fieldId
              ),
            }
          : farm
      )
    );
  };

  const closeFarmForm = () => {
    setShowFarmForm(false);
    setFarmForm(initialFarmForm);
    setFormError("");
  };

  const closeFieldForm = () => {
    setShowFieldForm(false);
    setFieldForm(initialFieldForm);
    setFormError("");
  };

  return (
    <div className="farm-management-page">
      {!selectedFarm ? (
        <>
          <div className="farm-management-header">
            <div>
              <p className="farm-eyebrow">YOUR AGRICULTURAL SPACE</p>
              <h1>My Farms</h1>
              <p className="farm-description">
                Manage all your farms, locations and agricultural land
                from one place.
              </p>
            </div>

            <button
              className="farm-add-button"
              onClick={() => setShowFarmForm(true)}
            >
              <Plus size={18} />
              Add New Farm
            </button>
          </div>

          <div className="farm-stats">
            <div className="farm-stat-card">
              <div className="farm-stat-icon green">
                <Sprout />
              </div>
              <div>
                <p>Total Farms</p>
                <h2>{farms.length}</h2>
              </div>
            </div>

            <div className="farm-stat-card">
              <div className="farm-stat-icon orange">
                <LandPlot />
              </div>
              <div>
                <p>Total Land Area</p>
                <h2>
                  {totalArea.toFixed(2)} <span>acres</span>
                </h2>
              </div>
            </div>

            <div className="farm-stat-card">
              <div className="farm-stat-icon blue">
                <Wheat />
              </div>
              <div>
                <p>Total Fields</p>
                <h2>{totalFields}</h2>
              </div>
            </div>
          </div>

          {farms.length === 0 ? (
            <div className="farm-empty-state">
              <div className="farm-empty-icon">
                <Tractor size={36} />
              </div>
              <h2>Your farming journey starts here</h2>
              <p>
                Register your farms, even if they are located in
                different villages or districts. You can add fields
                separately inside each farm.
              </p>
              <button
                className="farm-add-button"
                onClick={() => setShowFarmForm(true)}
              >
                <Plus size={18} />
                Register Your First Farm
              </button>
            </div>
          ) : (
            <div className="farm-list-section">
              <div className="farm-list-heading">
                <div>
                  <h2>Your Registered Farms</h2>
                  <p>Select a farm to manage its individual fields.</p>
                </div>
                <span>{farms.length} farms</span>
              </div>

              <div className="farm-cards">
                {farms.map((farm) => {
                  const farmUsedArea = farm.fields.reduce(
                    (sum, field) => sum + Number(field.fieldArea),
                    0
                  );

                  return (
                    <button
                      type="button"
                      className="farm-card farm-card-clickable"
                      key={farm.id}
                      onClick={() => setSelectedFarmId(farm.id)}
                    >
                      <div className="farm-card-top">
                        <div className="farm-card-icon">
                          <Sprout size={24} />
                        </div>
                        <span className="farm-status">
                          {farm.fields.length} fields
                        </span>
                      </div>

                      <h3>{farm.farmName}</h3>

                      <p className="farm-card-location">
                        <MapPin size={15} />
                        {farm.location}
                      </p>

                      <div className="farm-card-details">
                        <div>
                          <span>Total Land</span>
                          <strong>{farm.totalArea} acres</strong>
                        </div>
                        <div>
                          <span>Field Area Used</span>
                          <strong>{farmUsedArea.toFixed(2)} acres</strong>
                        </div>
                      </div>

                      <div className="farm-card-footer">
                        <span>Manage this farm</span>
                        <ChevronRight size={18} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <button
            className="farm-back-link farm-back-button"
            onClick={() => setSelectedFarmId(null)}
          >
            <ArrowLeft size={16} />
            All Farms
          </button>

          <div className="farm-management-header farm-detail-header">
            <div>
              <p className="farm-eyebrow">FARM DETAILS</p>
              <h1>{selectedFarm.farmName}</h1>
              <p className="farm-description">
                <MapPin size={15} />
                {selectedFarm.location}
              </p>
            </div>

            <button
              className="farm-add-button"
              onClick={() => setShowFieldForm(true)}
              disabled={remainingArea <= 0}
            >
              <Plus size={18} />
              Add New Field
            </button>
          </div>

          <div className="farm-stats">
            <div className="farm-stat-card">
              <div className="farm-stat-icon orange">
                <LandPlot />
              </div>
              <div>
                <p>Total Farm Area</p>
                <h2>{selectedFarm.totalArea} <span>acres</span></h2>
              </div>
            </div>

            <div className="farm-stat-card">
              <div className="farm-stat-icon green">
                <Sprout />
              </div>
              <div>
                <p>Registered Fields</p>
                <h2>{selectedFarm.fields.length}</h2>
              </div>
            </div>

            <div className="farm-stat-card">
              <div className="farm-stat-icon blue">
                <Droplets />
              </div>
              <div>
                <p>Remaining Area</p>
                <h2>{remainingArea.toFixed(2)} <span>acres</span></h2>
              </div>
            </div>
          </div>

          <div className="farm-area-progress">
            <div className="farm-area-progress-heading">
              <strong>Land allocation</strong>
              <span>
                {usedArea.toFixed(2)} / {selectedFarm.totalArea} acres
              </span>
            </div>
            <div className="farm-progress-track">
              <div
                className="farm-progress-fill"
                style={{
                  width: `${Math.min(
                    100,
                    (usedArea / selectedFarm.totalArea) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="farm-list-section">
            <div className="farm-list-heading">
              <div>
                <h2>Fields in this farm</h2>
                <p>
                  Each field has its own soil, crop and water information.
                </p>
              </div>
              <span>{selectedFarm.fields.length} fields</span>
            </div>

            {selectedFarm.fields.length === 0 ? (
              <div className="farm-empty-state">
                <div className="farm-empty-icon">
                  <Leaf size={34} />
                </div>
                <h2>No fields added yet</h2>
                <p>
                  Divide this farm into individual fields. You can
                  assign a different soil type and crop to each field.
                </p>
                <button
                  className="farm-add-button"
                  onClick={() => setShowFieldForm(true)}
                >
                  <Plus size={18} />
                  Add First Field
                </button>
              </div>
            ) : (
              <div className="farm-cards">
                {selectedFarm.fields.map((field) => (
                  <div className="farm-card" key={field.id}>
                    <div className="farm-card-top">
                      <div className="farm-card-icon">
                        <Wheat size={23} />
                      </div>
                      <button
                        type="button"
                        className="farm-delete-button"
                        onClick={() => deleteField(field.id)}
                        aria-label={`Delete ${field.fieldName}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <h3>{field.fieldName}</h3>

                    <p className="farm-card-location">
                      <LandPlot size={15} />
                      {field.fieldArea} acres
                    </p>

                    <div className="farm-field-crop">
                      <Sprout size={17} />
                      <span>Current crop</span>
                      <strong>{field.currentCrop}</strong>
                    </div>

                    <div className="farm-card-details">
                      <div>
                        <span>Soil Type</span>
                        <strong>{field.soilType}</strong>
                      </div>
                      <div>
                        <span>Irrigation</span>
                        <strong>{field.irrigation}</strong>
                      </div>
                      <div>
                        <span>Water Availability</span>
                        <strong>{field.waterAvailability}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <div className="farm-info-note">
        <Leaf size={19} />
        <p>
          <strong>Farm Memory begins here.</strong> NELVIORA AI will
          eventually connect each field with its own soil reports,
          crop cycles, expenses and harvest records. Information from
          different fields will remain separate.
        </p>
      </div>

      <Link to="/farmer/dashboard" className="farm-back-link">
        <ChevronRight size={16} />
        Back to Dashboard
      </Link>

      {showFarmForm && (
        <div className="farm-modal-overlay">
          <div className="farm-form-card">
            <div className="farm-form-heading">
              <div>
                <p className="farm-eyebrow">REGISTER A LOCATION</p>
                <h2>Add a New Farm</h2>
                <p>Enter the basic details of this agricultural property.</p>
              </div>
              <button
                className="farm-close-button"
                onClick={closeFarmForm}
                type="button"
                aria-label="Close form"
              >
                <X />
              </button>
            </div>

            <form onSubmit={addFarm}>
              <div className="farm-form-grid">
                <div className="farm-input-group">
                  <label>Farm Name *</label>
                  <input
                    name="farmName"
                    value={farmForm.farmName}
                    onChange={handleFarmChange}
                    placeholder="e.g. Green Valley Farm"
                    required
                  />
                </div>

                <div className="farm-input-group">
                  <label>Location *</label>
                  <input
                    name="location"
                    value={farmForm.location}
                    onChange={handleFarmChange}
                    placeholder="Village, Mandal, District"
                    required
                  />
                </div>

                <div className="farm-input-group">
                  <label>Total Land Area (Acres) *</label>
                  <input
                    type="number"
                    name="totalArea"
                    value={farmForm.totalArea}
                    onChange={handleFarmChange}
                    placeholder="e.g. 5"
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              {formError && <p className="farm-form-error">{formError}</p>}

              <div className="farm-form-actions">
                <button
                  type="button"
                  className="farm-cancel-button"
                  onClick={closeFarmForm}
                >
                  Cancel
                </button>
                <button type="submit" className="farm-save-button">
                  <Save size={17} />
                  Save Farm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showFieldForm && selectedFarm && (
        <div className="farm-modal-overlay">
          <div className="farm-form-card">
            <div className="farm-form-heading">
              <div>
                <p className="farm-eyebrow">FIELD INFORMATION</p>
                <h2>Add a Field</h2>
                <p>
                  Remaining land: {remainingArea.toFixed(2)} acres
                </p>
              </div>
              <button
                className="farm-close-button"
                onClick={closeFieldForm}
                type="button"
                aria-label="Close form"
              >
                <X />
              </button>
            </div>

            <form onSubmit={addField}>
              <div className="farm-form-grid">
                <div className="farm-input-group">
                  <label>Field Name *</label>
                  <input
                    name="fieldName"
                    value={fieldForm.fieldName}
                    onChange={handleFieldChange}
                    placeholder="e.g. North Field"
                    required
                  />
                </div>

                <div className="farm-input-group">
                  <label>Field Area (Acres) *</label>
                  <input
                    type="number"
                    name="fieldArea"
                    value={fieldForm.fieldArea}
                    onChange={handleFieldChange}
                    placeholder="e.g. 2"
                    min="0.01"
                    max={remainingArea}
                    step="0.01"
                    required
                  />
                </div>

                <div className="farm-input-group">
                  <label>Soil Type *</label>
                  <select
                    name="soilType"
                    value={fieldForm.soilType}
                    onChange={handleFieldChange}
                    required
                  >
                    <option value="">Select soil type</option>
                    <option>Black Soil</option>
                    <option>Red Soil</option>
                    <option>Sandy Soil</option>
                    <option>Clay Soil</option>
                    <option>Loamy Soil</option>
                    <option>Mixed Soil</option>
                    <option>Unknown</option>
                  </select>
                </div>

                <div className="farm-input-group">
                  <label>Current Crop *</label>
                  <select
                    name="currentCrop"
                    value={fieldForm.currentCrop}
                    onChange={handleFieldChange}
                    required
                  >
                    <option value="">Select current crop</option>
                    <option>Chilli</option>
                    <option>Cotton</option>
                    <option>Paddy</option>
                    <option>Maize</option>
                    <option>Wheat</option>
                    <option>Jowar</option>
                    <option>Bajra</option>
                    <option>Ragi</option>
                    <option>Red Gram</option>
                    <option>Green Gram</option>
                    <option>Black Gram</option>
                    <option>Groundnut</option>
                    <option>Soybean</option>
                    <option>Turmeric</option>
                    <option>Other</option>
                    <option>Not yet planted</option>
                  </select>
                </div>

                <div className="farm-input-group">
                  <label>Irrigation Source *</label>
                  <select
                    name="irrigation"
                    value={fieldForm.irrigation}
                    onChange={handleFieldChange}
                    required
                  >
                    <option value="">Select water source</option>
                    <option>Borewell</option>
                    <option>Canal</option>
                    <option>Rainfed</option>
                    <option>Open Well</option>
                    <option>Drip Irrigation</option>
                    <option>Multiple Sources</option>
                  </select>
                </div>

                <div className="farm-input-group">
                  <label>Water Availability *</label>
                  <select
                    name="waterAvailability"
                    value={fieldForm.waterAvailability}
                    onChange={handleFieldChange}
                    required
                  >
                    <option value="">Select availability</option>
                    <option>Good</option>
                    <option>Moderate</option>
                    <option>Limited</option>
                    <option>Seasonal</option>
                    <option>Uncertain</option>
                  </select>
                </div>
              </div>

              {formError && <p className="farm-form-error">{formError}</p>}

              <div className="farm-form-actions">
                <button
                  type="button"
                  className="farm-cancel-button"
                  onClick={closeFieldForm}
                >
                  Cancel
                </button>
                <button type="submit" className="farm-save-button">
                  <Save size={17} />
                  Save Field
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default FarmManagement;
