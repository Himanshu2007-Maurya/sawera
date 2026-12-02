# SAWERA - AI/ML Architecture

## 1. Project Overview

Sawera is an agricultural residue management and crop-fire monitoring platform.

The AI/ML subsystem will provide data-driven estimates, forecasts and risk insights to support farmers, contractors, buyers and authorized Fire Department officers.

The system will use validated datasets, preprocessing pipelines, machine learning models, evaluation procedures and FastAPI inference services.

## 2. AI/ML Modules

### Module 1: Crop Residue Quantity Estimation

Objective:
Estimate the approximate agricultural residue quantity available on a farm.

Input data:

- Crop type
- Field area
- Moisture level
- Crop and residue quality
- Field images, when available
- Actual measured residue quantity for calibration

Potential techniques:

- Regression
- Image preprocessing
- Computer Vision
- Image-based estimation, subject to dataset availability

Expected output:

- Estimated residue quantity
- Estimation range
- Confidence or uncertainty information
- Estimation method
- Model version
- Prediction status

### Module 2: Biomass Price Forecasting

Objective:
Estimate future biomass prices using historical market information.

Input data:

- Historical biomass prices
- Crop and residue type
- Market information
- Date and season
- Quality and moisture information, when available

Potential techniques:

- Time-series analysis
- Regression
- Seasonal feature engineering

Expected output:

- Forecast price range
- Forecast period
- Uncertainty information
- Model version
- Data source and status

### Module 3: Baler and Equipment Demand Forecasting

Objective:
Estimate demand for agricultural residue collection and processing equipment.

Input data:

- Historical equipment bookings
- Equipment availability
- Service requests
- Service area
- Crop harvesting season
- Historical demand

Potential techniques:

- Regression
- Time-series analysis
- Descriptive statistical baseline

Expected output:

- Estimated equipment demand
- Forecast period
- Demand category
- Confidence or status
- Model version

### Module 4: Agricultural Fire-Risk Baseline

Objective:
Estimate agricultural areas that may have elevated fire risk.

Input data:

- Historical fire incidents
- Weather information
- Temperature and humidity
- Land and crop information
- Historical satellite hotspot records, where available

Potential techniques:

- Classification
- Statistical risk scoring
- Geospatial feature engineering, if justified

Expected output:

- Risk category
- Contributing factors
- Prediction confidence
- Data timestamp
- Model version
- Risk assessment status

Important:
A risk prediction is not proof of a fire. Satellite hotspots and public reports must remain unverified alerts until reviewed by authorized officers.

## 3. Planned AI/ML Architecture

Input Data
|
v
Data Validation
|
v
Data Preprocessing
|
v
Feature Engineering
|
v
AI/ML Model Layer
|
v
Prediction and Evaluation
|
v
FastAPI Inference Services
|
v
Frontend Applications

## 4. AI/ML Folder Responsibilities

backend/app/ml/

- preprocessing/: Data cleaning and preparation.
- features/: Feature engineering and transformation.
- models/: Model definitions and model registry.
- training/: Reproducible model training pipelines.
- evaluation/: Metrics, validation and error analysis.
- inference/: Prediction services and fallback handling.

## 5. Data Ownership and Sources

The backend is responsible for receiving, validating and storing authorized project data.

The AI/ML subsystem is responsible for dataset documentation, preprocessing, feature engineering, training, evaluation and prediction.

Every dataset must have:

- Source and owner information.
- License and usage permissions.
- Collection date.
- Data description.
- Quality checks.
- Missing-value information.
- Label definitions, where applicable.

No dataset or model should be used without checking its usage rights.

## 6. Model Development Policy

- No model training without suitable and permitted data.
- Maintain separate training, validation and test datasets.
- Prevent data leakage.
- Record model versions and configurations.
- Evaluate models using appropriate metrics.
- Never invent model accuracy or prediction results.
- Use documented manual or statistical fallbacks when validated models are unavailable.
- Clearly label preliminary estimates and illustrative data.

## 7. Backend Integration

FastAPI will expose validated endpoints for AI/ML inference.

The API layer will:

- Validate input data.
- Call the relevant inference service.
- Return structured outputs.
- Handle model unavailability.
- Record model version and prediction status.

## 8. Privacy and Safety

- Protect farmer personal information.
- Restrict access according to user roles.
- Avoid unnecessary exposure of exact farm coordinates.
- Keep evidence and incident data access-controlled.
- Never treat predicted fire risk as confirmed fire detection.

## 9. Development Schedule

Day 1-50:
Prepare backend foundation, data ownership, schemas and application workflows.

Day 51-52:
Dataset register, licensing, annotation schema, preprocessing and baseline experiments.

Day 53-55:
Residue estimation and inference API.

Day 56:
Biomass price forecasting.

Day 57:
Equipment demand forecasting.

Day 58:
Fire-risk baseline.

Day 59:
Evaluation, leakage checks, error analysis and model card.

Day 60:
AI/ML integration and regression testing.

## 10. Current Implementation Status

Status: Architecture planning.

No trained ML model or validated prediction is claimed at this stage.
