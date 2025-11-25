/*
  # Add Potluck Items Table

  1. New Tables
    - `potluck_items`
      - `id` (uuid, primary key)
      - `item_name` (text) - What food/drink item they're bringing
      - `guest_name` (text) - Name of the person bringing the item
      - `category` (text) - appetizer, main, side, dessert, beverage
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on potluck_items table
    - Add policies for public read access (anyone can view)
    - Add policies for public insert access (anyone can sign up)
*/

CREATE TABLE IF NOT EXISTS potluck_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_name text NOT NULL,
  guest_name text NOT NULL,
  category text NOT NULL DEFAULT 'other',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE potluck_items ENABLE ROW LEVEL SECURITY;

-- Allow anyone to view potluck items
CREATE POLICY "Anyone can view potluck items"
  ON potluck_items FOR SELECT
  USING (true);

-- Allow anyone to add potluck items
CREATE POLICY "Anyone can add potluck items"
  ON potluck_items FOR INSERT
  WITH CHECK (true);