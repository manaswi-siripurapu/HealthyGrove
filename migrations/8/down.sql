
DELETE FROM guidance_steps WHERE guidance_card_id IN (
  SELECT id FROM guidance_cards WHERE disease_name IN ('Apple_scab', 'Tomato_early_blight', 'Tomato_late_blight', 'Potato_early_blight')
);
