/*
  # Add Dirty Santa participation field to RSVPs

  1. Changes
    - Add `bringing_gift` column to `rsvps` table to track if guest is participating in Dirty Santa
    - Default value is `false` (optional participation)

  2. Notes
    - This allows guests to indicate whether they want to participate in Dirty Santa gift exchange
    - Non-nullable field with default value ensures data integrity
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'rsvps' AND column_name = 'bringing_gift'
  ) THEN
    ALTER TABLE rsvps ADD COLUMN bringing_gift boolean DEFAULT false NOT NULL;
  END IF;
END $$;