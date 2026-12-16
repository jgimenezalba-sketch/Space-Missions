
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kogbdfjplbxmtxgkucmk.supabase.co";

const supabaseKey = "sb_publishable_KIOvCQaC7zJg8HgXVmzo0w_taqs2Rag";

export const supabase = createClient(supabaseUrl, supabaseKey);
