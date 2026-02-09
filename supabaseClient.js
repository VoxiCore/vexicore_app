import { createClient } from "@supabase/supabase-js";

// Datele astea sunt unice pentru proiectul tău VoxiCore
const supabaseUrl = "https://blxmgycnojcvdmytsglw.supabase.co";
const supabaseAnonKey = "blxmgycnojcvdmytsglw";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
