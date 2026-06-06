import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://lpifhsjevcpnduxlgyos.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjMxMjBhNTQ0LTA4MzMtNGM0Mi05Mjc2LTFjNzYxMDkyYzk5ZCJ9.eyJwcm9qZWN0SWQiOiJscGlmaHNqZXZjcG5kdXhsZ3lvcyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzgwNzY3MjY3LCJleHAiOjIwOTYxMjcyNjcsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.3ilIHlh8osoGsufrR0SPUfEgGgsbxAKcEQLjTvdgr5U';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };