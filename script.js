const { createApp, ref, computed } = Vue;

createApp({
    setup() {
        // --- 1. Responsive State ---
        const lashStyle = ref('feline');
        const lashCurl = ref('B');
        const lashLength = ref(12);
        
        const quantity = ref(1);      
        const cartTotal = ref(0);     
        const isAdding = ref(false);  

        // --- 2. Configuration Items ---
        const styles = [
            { id: 'feline', label: 'Feline', sub: 'Archive' },
            { id: 'portrait', label: 'Portrait', sub: 'Classic' },
            { id: 'ethereal', label: 'Ethereal', sub: 'Muse' }
        ];

        // --- 3. Calculation Logic ---
        
        const currentImage = computed(() => {
            const style = lashStyle.value;
            const curl = lashCurl.value;
            const length = lashLength.value;
            
            // Generate filename
            const fileName = `${style}-${curl}-${length}.png`;
            return `images/${fileName}`;
        });

        // Product Name Combination
        const generatedProductName = computed(() => {
            const styleLabels = { 
                'feline': 'Feline Archive', 
                'portrait': 'Portrait Classic', 
                'ethereal': 'Ethereal Muse' 
            };
            return `${styleLabels[lashStyle.value]} // ${lashLength.value}MM // ${lashCurl.value}-Curl`;
        });

        // Price Calculation
        const calculatedPrice = computed(() => {
            let unitPrice = 35.00; 
            if (lashLength.value > 10) unitPrice += ((lashLength.value - 10) / 2) * 5;
            if (lashStyle.value === 'ethereal') unitPrice += 8.00;
            
            return unitPrice * quantity.value;
        });

        // --- 4. Functions ---
        
        const changeQty = (val) => {
            const next = quantity.value + val;
            if (next >= 1 && next <= 99) {
                quantity.value = next;
            }
        };

        const addToCart = () => {
            cartTotal.value += quantity.value;
            isAdding.value = true;
            setTimeout(() => {
                isAdding.value = false;
            }, 400);
            quantity.value = 1;
        };

        return {
            lashStyle, lashCurl, lashLength, quantity, cartTotal, isAdding,
            styles,
            currentImage,
            changeQty,
            addToCart,
            productName: generatedProductName,
            price: calculatedPrice
        };
    }
}).mount('#app');