
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rrlrxfqhzbglnrnencor.supabase.co';
// Remplacer par la clé fournie précédemment (la clé trouvée dans service-planner était tronquée)
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJybHJ4ZnFoemJnbG5ybmVuY29yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1MzI3MzIsImV4cCI6MjA4NjEwODczMn0.GQ3lHwOYCaj0_crIgOhH-H-TY3Kc9K0mioeNUl4S4H8'; 

export const supabase = createClient(supabaseUrl, supabaseKey);
