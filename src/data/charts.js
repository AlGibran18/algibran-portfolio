// Values come from the project repositories. SHAP values marked `measured` were read from the
// published chart, because the reports only list the largest ones as text.
export const charts = {
  shapImportance: {
    title: 'What drives the failure score',
    subtitle: 'Mean absolute SHAP value (log-odds), 1,500 validation rows',
    footnote: 'Synthetic AI4I benchmark',
    decimals: 2,
    rows: [
      { label: 'Torque', value: 1.061, note: 'Turning force in newton metres. The strongest signal for the model.' },
      { label: 'Tool wear', value: .922, note: 'Minutes the current tool has been in use.' },
      { label: 'Rotational speed', value: .655, note: 'Spindle speed in revolutions per minute.' },
      { label: 'Air temperature', value: .650, note: 'Ambient temperature in kelvin, almost level with rotational speed.' },
      { label: 'Process temperature', value: .275, note: 'Machining temperature in kelvin.', measured: true },
      { label: 'Product type L', value: .107, note: 'Low-quality product variant.', measured: true },
      { label: 'Product type H', value: .009, note: 'High-quality product variant, close to no effect.', measured: true },
      { label: 'Product type M', value: .009, note: 'Medium-quality product variant, close to no effect.', measured: true },
    ],
  },
  shapExamples: {
    title: 'Why the model raised an alert, or missed one',
    subtitle: 'SHAP contribution to the failure score (log-odds)',
    footnote: 'Product types H and M add about 0.0 in all three cases. Bar values read from the published chart.',
    decimals: 1,
    domain: [-1.4, 2.4],
    legend: { positive: 'Raises the score', negative: 'Lowers the score' },
    labels: ['Torque', 'Tool wear', 'Rotational speed', 'Air temperature', 'Process temperature', 'Product type L'],
    views: [
      { label: 'Detected', note: 'A real failure. The score of 0.2691 just reached the alert threshold.', values: [-1.20, -.16, 1.78, 2.19, -.10, -.12] },
      { label: 'False alarm', note: 'An alert without a recorded failure. Score 0.2774.', values: [-.04, -.62, 1.58, .97, .41, .10] },
      { label: 'Missed', note: 'A real failure below the threshold. Score 0.1888.', values: [-1.19, -.67, 1.77, 2.07, -.11, .07] },
    ],
  },
  driftAlerts: {
    title: 'A torque shift more than triples the alert rate',
    subtitle: 'Share of observations that raise an alert, same model and threshold',
    footnote: 'Synthetic benchmark with a simulated +10 Nm offset',
    decimals: 2,
    unit: '%',
    rows: [
      { label: 'Training data', value: 3.49, note: '244 of 7,000 observations raise an alert.', quiet: true },
      { label: 'Original validation', value: 3.47, note: '52 of 1,500 observations raise an alert.', quiet: true },
      { label: 'Torque +10 Nm', value: 12.13, note: '182 of 1,500 observations raise an alert after the simulated offset.' },
    ],
  },
  pm25Error: {
    title: 'Forecast error, three hours ahead',
    subtitle: 'Test MAE in µg/m³ on 65 simulated windows. Lower is better.',
    footnote: 'Simulated data',
    decimals: 2,
    rows: [
      { label: 'Persistence baseline', value: 4.561, note: 'Assumes the next reading equals the current one.', quiet: true },
      { label: 'Selected XGBoost', value: 1.916, note: '58% lower error than the persistence baseline.' },
    ],
  },
  pm25Selection: {
    title: 'Choosing the forecasting model',
    subtitle: 'Validation RMSE in µg/m³. Lower is better.',
    footnote: 'Simulated data. The model was chosen on validation, before the test evaluation.',
    decimals: 3,
    rows: [
      { label: 'Run 1, baseline', value: 2.497, note: '50 trees, depth 3.', quiet: true },
      { label: 'Run 2, more trees', value: 2.443, note: '200 trees, depth 3. Selected for the lowest validation error.' },
      { label: 'Run 3, deeper', value: 2.728, note: '200 trees, depth 5.', quiet: true },
      { label: 'Run 4, regularized', value: 2.579, note: '300 trees, depth 4, with row and column sampling.', quiet: true },
    ],
  },
  countingError: {
    title: 'Counting error by preprocessing',
    subtitle: 'Mean absolute error in grapes per photo, 24 test photos. Lower is better.',
    footnote: 'Results from the CountVision team',
    decimals: 3,
    rows: [
      { label: 'P0, baseline', value: .583, note: 'Resized images without filtering.', quiet: true },
      { label: 'P1, Gaussian blur', value: .583, note: 'The same error as the baseline.', quiet: true },
      { label: 'P2, CLAHE', value: .375, note: 'Local contrast enhancement only.', quiet: true },
      { label: 'P3, gamma + filters', value: .333, note: 'A partial filter combination.', quiet: true },
      { label: 'P4, all filters', value: .125, note: 'Gamma, CLAHE, bilateral filtering, and sharpening. The lowest error.' },
    ],
  },
};
