-- Create appointments table
CREATE TABLE appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text,
  service text NOT NULL,
  date date NOT NULL,
  time time NOT NULL,
  status text DEFAULT 'Pending',
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Note: In a full production app, you might abstract Customers and Leads into separate tables.
-- For this initial setup, we will store all lead info directly on the appointment row for simplicity.
