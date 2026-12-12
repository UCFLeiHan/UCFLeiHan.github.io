---
title: "Real-Time Freeway Crash Occurrence and Type Prediction Using Connected Vehicle Data via a Spatiotemporal BiLSTM-Transformer"
collection: publications
category: journal
permalink: /publication/2026-05-13-freeway-crash-bilstm-transformer

authors: "Chenzhu Wang*, Mohamed Abdel-Aty, <strong>Lei Han</strong>, Samgyu Yang"
venue: "IEEE Open Journal of Intelligent Transportation Systems"
date: 2026-05-13
year: 2026
status: "published"
method: "Deep Learning"
data: "Connected Vehicle Data"
objects: "Real-Time Crash Prediction; Crash Type Prediction; Risky Driving Behavior"

header:
  teaser: publications/2026-05-13-freeway-crash-bilstm-transformer.png

abstract: >-
  This study predicts both crash occurrence and crash type on freeway segments using connected vehicle trajectories sampled every three seconds and matched to crash reports. The model uses speed and volume alongside driving behaviors such as hard braking and lane changes. Spatiotemporal attention combines observations from the target segment and its neighbors in the 5–20 minutes before a crash. A BiLSTM-Transformer encoder then estimates crash probability and distinguishes patterns associated with rear-end and sideswipe crashes. Across the reported comparisons, gains over the best baseline reached 0.018 in AUC and 0.9 percentage points in accuracy, with a reduction of up to 0.017 in the false alarm rate.
description: "A spatiotemporal BiLSTM-Transformer uses connected vehicle traffic and driving behavior features to predict freeway crash occurrence and type."

doi: "https://doi.org/10.1109/OJITS.2026.3693139"
citation: 'Wang, C., Abdel-Aty, M., Han, L., & Yang, S. (2026). Real-time freeway crash occurrence and type prediction using connected vehicle data via a spatiotemporal BiLSTM-Transformer. <i>IEEE Open Journal of Intelligent Transportation Systems</i>, 7, 1293–1310.'
bibtex: |
  @article{wang2026bilstmtransformer,
    title={Real-time freeway crash occurrence and type prediction using connected vehicle data via a spatiotemporal {BiLSTM-Transformer}},
    author={Wang, Chenzhu and Abdel-Aty, Mohamed and Han, Lei and Yang, Samgyu},
    journal={IEEE Open Journal of Intelligent Transportation Systems},
    volume={7},
    pages={1293--1310},
    year={2026},
    doi={10.1109/OJITS.2026.3693139}
  }
paperurl: "https://doi.org/10.1109/OJITS.2026.3693139"
---
