import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bdyqlkybejdaqseboopx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJkeXFsa3liZWpkYXFzZWJvb3B4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNjgzOTIsImV4cCI6MjA3Nzk0NDM5Mn0.rELk34TDl9jSeL22DGq7Mdboj5zFEqN18h2r9ngolos'

export const supabase = createClient(supabaseUrl, supabaseKey)