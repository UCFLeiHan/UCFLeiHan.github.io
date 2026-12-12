---
title: "Real-Time Arterial Crash Risk Prediction and Interpretation Integrating Connected Vehicle, Signal, and Weather Data"
collection: publications
category: conference
permalink: /publication/arterial-crash-risk-prediction

authors: "<strong>Lei Han</strong>*, Mohamed Abdel-Aty, Yang-Jun Joo, Samgyu Yang"
venue: "2027 TRB Annual Meeting"
date: 2026-12-11
year: 2027
status: "accepted"
under_review_venue: "Accident Analysis & Prevention"
method: "Deep Learning"
data: "Connected Vehicle Data; Signal Data; Weather Data"
objects: "Real-Time Crash Prediction; Risky Driving Behavior"

header:
  teaser: publications/2026-12-11-arterial-crash-risk-graphical-abstract.png

abstract: >-
  This study uses connected vehicle (CV) trajectories, traffic signal timing, and weather observations to predict short-term crash risk on urban arterials. The trajectory data capture both macroscopic traffic conditions and individual driving behaviors such as lane changes and hard braking. A multibranch Transformer encodes each data source separately, then uses cross-attention to combine their temporal patterns. In a case-control evaluation across 1,050 arterial segments, the model achieved 0.795 recall, 0.606 F1, and 0.889 AUC. Ablation experiments showed the benefit of including all three data sources and using cross-attention. SHAP analysis identified travel time, speed volatility, and several risky driving behaviors as important contributors. Case studies illustrated how the model could warn of high-risk conditions 5–10 minutes before a crash.
description: "A multibranch Transformer combines connected vehicle, traffic signal, and weather data to predict and interpret short-term crash risk across an urban arterial network."
---
