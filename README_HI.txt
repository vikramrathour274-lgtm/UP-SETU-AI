UP-SETU AI – शुरुआती MVP डेमो

इस ZIP में क्या है:
- नागरिक शिकायत फॉर्म
- Admin डेमो डैशबोर्ड
- स्थानीय ब्राउज़र में डेमो रिकॉर्ड सेव
- CSV एक्सपोर्ट
- PWA manifest और service worker

महत्वपूर्ण सीमाएं:
1. यह अभी केवल फ्रंटएंड प्रोटोटाइप है।
2. डेटा केवल उसी ब्राउज़र/डिवाइस के localStorage में सेव होता है।
3. फोटो का वास्तविक अपलोड/स्टोरेज नहीं होता; केवल चुनी गई फाइल का नाम रिकॉर्ड होता है।
4. GPS अनुमति मिलने पर निर्देशांक केवल स्थानीय डेमो रिकॉर्ड में सेव होते हैं।
5. कोई AI फोटो विश्लेषण, सुरक्षित लॉगिन, क्लाउड डेटाबेस या सरकारी पोर्टल इंटीग्रेशन अभी नहीं है।
6. Admin डैशबोर्ड असुरक्षित डेमो है। इसे इंटरनेट पर असली शिकायतों/निजी डेटा के साथ इस्तेमाल न करें।
7. PWA install/service worker के लिए HTTPS hosting जरूरी है; सीधे file खोलने पर सभी सुविधाएं नहीं चलेंगी।

मोबाइल पर चलाने का आसान तरीका:
- ZIP extract करें।
- index.html को preview करने के लिए किसी HTML editor में खोलें।
- PWA install के लिए बाद में HTTPS hosting पर publish करें।

अगला विकास चरण:
- Supabase Auth + Database + Storage
- Role-based citizen/admin access
- Server-side validation and Row Level Security
- Gemini API को सुरक्षित server/edge function के जरिए जोड़ना
- असली शिकायत स्टेटस/ऑडिट लॉग
