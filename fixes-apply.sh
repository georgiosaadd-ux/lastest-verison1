#!/bin/bash

echo "🔧 Applying critical fixes..."

# Delete unused files
rm -f src/components/Cart.old.tsx
rm -f src/components/UpsellCard.tsx  
rm -f src/components/UpsellModal.tsx
rm -f src/supabaseClient.ts

echo "✅ Deleted 4 unused files"
echo ""
echo "⚠️  MANUAL STEPS REQUIRED:"
echo ""
echo "1. Edit src/components/EbookGrid.tsx:"
echo "   - Delete lines 1-20 (Supabase client definition)"
echo "   - Add: import { supabase } from '../utils/supabase';"
echo "   - Delete line 116 and 141 (null checks)"
echo ""
echo "2. Edit src/components/Testimonials.tsx:"
echo "   - Delete lines 1-7 (Supabase client definition)"  
echo "   - Add: import { supabase } from '../utils/supabase';"
echo ""
echo "3. Edit src/main.tsx:"
echo "   - Add error boundary (see Fix #5 above)"
echo ""
echo "4. Edit src/App.tsx:"
echo "   - Remove unused imports (see Fix #4 above)"
echo ""
echo "5. Run: npm run dev"
echo "6. Check console for errors"

echo ""
echo "✅ Automated cleanup complete!"