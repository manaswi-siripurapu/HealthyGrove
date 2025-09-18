
DELETE FROM treatment_guides WHERE disease_name IN (
  'Apple_scab', 'Apple_black_rot', 'Tomato_early_blight', 'Tomato_late_blight', 'Potato_early_blight'
);
