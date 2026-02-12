// ===== Extracted inline <script> block 1 =====
            // Only load visual edit scripts when inside an iframe
            if (window.self !== window.top) {
                // Load debug monitor script
                var debugMonitorScript = document.createElement('script');
                debugMonitorScript.src = 'https://assets.emergent.sh/scripts/debug-monitor.js';
                document.head.appendChild(debugMonitorScript);

                // Configure Tailwind
                window.tailwind = window.tailwind || {};
                tailwind.config = {
                    corePlugins: { preflight: false },
                };

                // Load Tailwind CDN
                var tailwindScript = document.createElement('script');
                tailwindScript.src = 'https://cdn.tailwindcss.com';
                document.head.appendChild(tailwindScript);
            }
        

// ===== Extracted inline <script> block 2 =====
            !(function (t, e) {
                var o, n, p, r;
                e.__SV ||
                    ((window.posthog = e),
                    (e._i = []),
                    (e.init = function (i, s, a) {
                        function g(t, e) {
                            var o = e.split(".");
                            2 == o.length && ((t = t[o[0]]), (e = o[1])),
                                (t[e] = function () {
                                    t.push(
                                        [e].concat(
                                            Array.prototype.slice.call(
                                                arguments,
                                                0,
                                            ),
                                        ),
                                    );
                                });
                        }
                        ((p = t.createElement("script")).type =
                            "text/javascript"),
                            (p.crossOrigin = "anonymous"),
                            (p.async = !0),
                            (p.src =
                                s.api_host.replace(
                                    ".i.posthog.com",
                                    "-assets.i.posthog.com",
                                ) + "/static/array.js"),
                            (r =
                                t.getElementsByTagName(
                                    "script",
                                )[0]).parentNode.insertBefore(p, r);
                        var u = e;
                        for (
                            void 0 !== a ? (u = e[a] = []) : (a = "posthog"),
                                u.people = u.people || [],
                                u.toString = function (t) {
                                    var e = "posthog";
                                    return (
                                        "posthog" !== a && (e += "." + a),
                                        t || (e += " (stub)"),
                                        e
                                    );
                                },
                                u.people.toString = function () {
                                    return u.toString(1) + ".people (stub)";
                                },
                                o =
                                    "init me ws ys ps bs capture je Di ks register register_once register_for_session unregister unregister_for_session Ps getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey canRenderSurveyAsync identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty Es $s createPersonProfile Is opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing Ss debug xs getPageViewId captureTraceFeedback captureTraceMetric".split(
                                        " ",
                                    ),
                                n = 0;
                            n < o.length;
                            n++
                        )
                            g(u, o[n]);
                        e._i.push([i, s, a]);
                    }),
                    (e.__SV = 1));
            })(document, window.posthog || []);
            posthog.init("phc_xAvL2Iq4tFmANRE7kzbKwaSqp1HJjN7x48s3vr0CMjs", {
                api_host: "https://us.i.posthog.com",
                person_profiles: "identified_only", // or 'always' to create profiles for anonymous users as well,
                session_recording: {
                    recordCrossOriginIframes: true,
                },
            });
        

// ===== Extracted inline <script> block 3 =====
      (function(){
        const HOTEL_WHATSAPP = '967776666795';
        const modal = document.getElementById('bookingModal');
        const content = modal?.querySelector('.booking-content');
        const closeBtn = modal?.querySelector('.close-modal');
        const form = document.getElementById('bookingForm');
        const toast = document.getElementById('ehToast');

        if(!modal || !content || !closeBtn || !form) return;

        const fullName = document.getElementById('bf_fullName');
        const docType = document.getElementById('bf_docType');
        const docNo = document.getElementById('bf_docNo');
        const phone = document.getElementById('bf_phone');
        const stayType = document.getElementById('bf_stayType');
        const duration = document.getElementById('bf_duration');
        const durationCustomWrap = document.getElementById('bf_durationCustomWrap');
        const durationCustom = document.getElementById('bf_durationCustom');
        const date = document.getElementById('bf_date');
        const dayHidden = document.getElementById('bf_day');
        const dayRadios = Array.from(modal.querySelectorAll('input[name="bf_day_pick"]'));
        const guestsHidden = document.getElementById('bf_guests');
        const guestsText = document.getElementById('bf_guestsText');
        const minusBtn = document.getElementById('bf_minus');
        const plusBtn = document.getElementById('bf_plus');
        const groomsHidden = document.getElementById('bf_grooms');
        const toggleBtns = Array.from(modal.querySelectorAll('.toggle-btn'));
        const note = document.getElementById('bf_note');
        const copyBtn = document.getElementById('bf_copy');
        const sendBtn = document.getElementById('bf_send');

        // Wizard (6 steps)
        const steps = Array.from(modal.querySelectorAll('.bf-step'));
        const stepIndexEl = document.getElementById('bf_stepIndex');
        const stepTotalEl = document.getElementById('bf_stepTotal');
        const stepHintEl = document.getElementById('bf_stepHint');
        const dots = Array.from(modal.querySelectorAll('.bf-dot'));
        const bar = document.getElementById('bf_bar');
        const btnPrev = document.getElementById('bf_prev');
        const btnNext = document.getElementById('bf_next');
        const summaryBox = document.getElementById('bf_summary');
        const STEP_HINTS = ['الاسم','الوثيقة والجوال','تفاصيل الإقامة','تاريخ الحجز','الأفراد','التأكيد'];
        const TOTAL_STEPS = 6;
        let currentStep = 1;

        function showToast(message){
          if(!toast) return;
          toast.textContent = message;
          toast.style.display = 'block';
          clearTimeout(showToast._t);
          showToast._t = setTimeout(()=>{ toast.style.display='none'; }, 2200);
        }

        function openModal(){
          modal.hidden = false;
          modal.setAttribute('aria-hidden','false');
          document.body.classList.add('booking-modal-open');
          // Always start from step 1
          goToStep(1, {focus:true});
        }

        function closeModal(){
          modal.hidden = true;
          modal.setAttribute('aria-hidden','true');
          document.body.classList.remove('booking-modal-open');
        }

        function buildMessage(){
          const durationValue = duration.value === 'مخصص' ? (durationCustom.value || 'مخصص') : duration.value;
          const lines = [
            '📌 حجز جديد — فندق ايسن السياحي',
            '',
            `👤 الاسم: ${fullName.value}`,
            `🪪 نوع الوثيقة: ${docType.value}`,
            `🔢 رقم الوثيقة: ${docNo.value}`,
            `📞 الجوال: ${phone.value}`,
            `🏨 نوع الإقامة: ${stayType.value}`,
            `⏳ المدة: ${durationValue}`,
            `📆 تاريخ الحجز: ${((dayHidden?.value||'').trim() ? ((dayHidden.value||'').trim() + ' - ') : '')}${date.value}`,
            `👥 عدد الأفراد: ${guestsHidden.value}`,
            `💍 حجز لعرسان: ${groomsHidden.value}`,
          ];
          const n = (note.value || '').trim();
          if(n) lines.push(`📝 ملاحظة: ${n}`);
          lines.push('', '—', 'تم الإرسال عبر نموذج الحجز في الموقع');
          return lines.join("\n");
        }

        function applyDurationRequirement(){
          if(!duration || !durationCustomWrap || !durationCustom) return;
          if(duration.value === 'مخصص'){
            durationCustomWrap.style.display = 'block';
            durationCustom.required = true;
          }else{
            durationCustomWrap.style.display = 'none';
            durationCustom.required = false;
            durationCustom.value = durationCustom.value || '';
          }
        }

        function validateStep(step){
          applyDurationRequirement();
          const stepEl = steps.find(s => String(s.getAttribute('data-step')) === String(step));
          if(!stepEl) return true;
          // Validate only inputs inside the current step
          const fields = Array.from(stepEl.querySelectorAll('input, select, textarea'))
            .filter(el => !el.disabled && el.type !== 'hidden');
          for(const el of fields){
            // For radio day pills, the required field is bf_date (date input), so ignore radios.
            if(el.type === 'radio') continue;
            if(!el.checkValidity()){
              el.reportValidity?.();
              try{ el.scrollIntoView({block:'center', behavior:'smooth'}); }catch(e){}
              el.focus?.();
              return false;
            }
          }
          return true;
        }

        function validateAll(){
          applyDurationRequirement();
          const fields = Array.from(form.querySelectorAll('input, select, textarea'))
            .filter(el => !el.disabled && el.type !== 'hidden');
          for(const el of fields){
            if(el.type === 'radio') continue;
            if(!el.checkValidity()){
              el.reportValidity?.();
              return false;
            }
          }
          return true;
        }

        function updateSummary(){
          if(!summaryBox) return;
          const durationValue = duration?.value === 'مخصص' ? (durationCustom?.value || 'مخصص') : (duration?.value || '');
          const dayPart = ((dayHidden?.value||'').trim() ? ((dayHidden.value||'').trim() + ' - ') : '');
          const lines = [
            `👤 الاسم: ${fullName?.value || '—'}`,
            `🪪 الوثيقة: ${(docType?.value || '—')} — ${(docNo?.value || '—')}`,
            `📞 الجوال: ${phone?.value || '—'}`,
            `🏨 نوع الإقامة: ${stayType?.value || '—'}`,
            `⏳ المدة: ${durationValue || '—'}`,
            `📆 التاريخ: ${(date?.value ? (dayPart + date.value) : '—')}`,
            `👥 الأفراد: ${guestsHidden?.value || '1'}`,
            `💍 عرسان: ${groomsHidden?.value || 'لا'}`,
          ];
          const n = (note?.value || '').trim();
          if(n) lines.push(`📝 ملاحظة: ${n}`);
          summaryBox.textContent = lines.join('\n');
        }

        function renderStep(){
          const s = Math.max(1, Math.min(TOTAL_STEPS, currentStep));
          currentStep = s;
          steps.forEach(el => el.classList.toggle('active', String(el.getAttribute('data-step')) === String(s)));
          if(stepIndexEl) stepIndexEl.textContent = String(s);
          if(stepTotalEl) stepTotalEl.textContent = String(TOTAL_STEPS);
          if(stepHintEl) stepHintEl.textContent = STEP_HINTS[s-1] || '';
          dots.forEach((d, i) => d.classList.toggle('active', i < s));
          if(bar) bar.style.width = `${Math.round((s / TOTAL_STEPS) * 100)}%`;

          // Prev/Next state
          if(btnPrev) btnPrev.style.visibility = (s === 1) ? 'hidden' : 'visible';
          if(btnNext) btnNext.textContent = (s === TOTAL_STEPS) ? 'إرسال' : 'التالي';

          // Update summary on the last step
          if(s === TOTAL_STEPS) updateSummary();

          // Avoid having two "send" buttons: use Next button as Send on last step
          if(sendBtn){
            sendBtn.style.display = (s === TOTAL_STEPS) ? 'none' : '';
          }
        }

        function goToStep(step, opts){
          currentStep = step;
          renderStep();
          if(opts?.focus){
            const stepEl = steps.find(x => String(x.getAttribute('data-step')) === String(currentStep));
            const focusable = stepEl?.querySelector('input, select, textarea, button');
            setTimeout(()=>{ focusable?.focus?.(); }, 30);
          }
        }

                // Attach open handlers to any element (outside the modal) that contains: حجز / احجز / booking / book
        function normalizeTriggerText(t){
          return (t || '')
            .replace(/\s+/g,' ')
            // remove emojis & punctuation (keep Arabic/English letters, numbers, spaces)
            .replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF0-9A-Za-z ]+/g,'')
            .trim()
            .toLowerCase();
        }

        
        function wireTriggers(){
          const isTrigger = (txt)=>{
            if(!txt) return false;
            if(txt.includes('حجز') || txt.includes('احجز') || txt.includes('الحجز')) return true;
            if(txt.includes('booking') || txt.includes('book') || txt.includes('reserve')) return true;
            return false;
          };

          document.querySelectorAll('button, a').forEach(el=>{
            if(el.closest('#bookingModal')) return;
            if(el.closest('#offerModal')) return;
            if(el.classList.contains('offer-details-btn')) return;
            const txt = normalizeTriggerText(el.textContent);
            if(!isTrigger(txt)) return;
            el.addEventListener('click', (e)=>{
              e.preventDefault();
              openModal();
            });
          });
        }

        wireTriggers();


        // Header hide/show on scroll (hide on down, show on up)
        const header = document.querySelector('.hotel-header');
        let lastY = window.scrollY || 0;
        function onScroll(){
          const y = window.scrollY || 0;
          if(header){
            header.classList.toggle('scrolled', y > 10);
            const goingDown = y > lastY;
            header.classList.toggle('hidden', goingDown && y > 80);
          }
          lastY = y;
        }
        window.addEventListener('scroll', onScroll, {passive:true});
        onScroll();
        // Close interactions
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
        document.addEventListener('keydown', (e)=>{ if(!modal.hidden && e.key === 'Escape') closeModal(); });

        // Wizard navigation (prev/next)
        if(btnPrev){
          btnPrev.addEventListener('click', ()=>{
            if(currentStep > 1) goToStep(currentStep - 1, {focus:true});
          });
        }

        if(btnNext){
          btnNext.addEventListener('click', ()=>{
            // If last step: submit
            if(currentStep >= TOTAL_STEPS){
              // Validate everything before submit
              if(!validateAll()) return;
              // Submit the form programmatically
              if(typeof form.requestSubmit === 'function') form.requestSubmit();
              else form.dispatchEvent(new Event('submit', {cancelable:true}));
              return;
            }
            // Otherwise validate current step and move forward
            if(!validateStep(currentStep)) return;
            goToStep(currentStep + 1, {focus:true});
          });
        }

        // Keep summary updated when editing fields
        form.addEventListener('input', ()=>{ if(currentStep === TOTAL_STEPS) updateSummary(); });

        // Guests stepper
        function setGuests(v){
          const n = Math.max(1, Math.min(20, v));
          guestsHidden.value = String(n);
          guestsText.textContent = String(n);
        }
        minusBtn.addEventListener('click', ()=> setGuests(parseInt(guestsHidden.value || '1',10) - 1));
        plusBtn.addEventListener('click', ()=> setGuests(parseInt(guestsHidden.value || '1',10) + 1));

        // Toggle grooms
        function setGrooms(val){
          groomsHidden.value = val === 'yes' ? 'نعم' : 'لا';
          toggleBtns.forEach(btn=>{
            const active = btn.getAttribute('data-grooms') === val;
            btn.classList.toggle('active', active);
          });
        }
        toggleBtns.forEach(btn=>{
          btn.addEventListener('click', ()=> setGrooms(btn.getAttribute('data-grooms')));
        });
        setGrooms('no');

        // Duration custom visibility
        duration.addEventListener('change', ()=>{
          if(duration.value === 'مخصص'){
            durationCustomWrap.style.display = 'block';
            durationCustom.required = true;
            durationCustom.focus();
          }else{
            durationCustomWrap.style.display = 'none';
            durationCustom.required = false;
            durationCustom.value = '';
          }
        });

        // Booking day pills (tick box) + auto from date
        function dayFromDate(dateStr){
          try{
            const d = new Date(dateStr + 'T00:00:00');
            const names = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
            return names[d.getDay()] || '';
          }catch(e){ return ''; }
        }

        function setDay(val){
          if(!dayHidden) return;
          dayHidden.value = val || '';
          dayRadios.forEach(r=>{
            const checked = r.value === val;
            r.checked = checked;
            const pill = r.closest('.pill');
            if(pill) pill.classList.toggle('active', checked);
          });
        }

        dayRadios.forEach(r=>{
          r.addEventListener('change', ()=> setDay(r.value));
        });

        date.addEventListener('change', ()=>{
          if(date.value){
            const dname = dayFromDate(date.value);
            setDay(dname);
          }
        });

        // init
        if(date.value){
          setDay(dayFromDate(date.value));
        }

        // Copy details
        copyBtn.addEventListener('click', async ()=>{
          if(!validateAll()) return;
          const msg = buildMessage();
          try{
            await navigator.clipboard.writeText(msg);
            showToast('✅ تم نسخ تفاصيل الحجز');
          }catch(err){
            // Fallback
            const ta = document.createElement('textarea');
            ta.value = msg;
            ta.style.position = 'fixed';
            ta.style.top = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            try{ document.execCommand('copy'); showToast('✅ تم نسخ تفاصيل الحجز'); }
            catch(e){ showToast('⚠️ لم يتم النسخ، جرّب مرة أخرى'); }
            document.body.removeChild(ta);
          }
        });

        // Submit -> WhatsApp
        form.addEventListener('submit', (e)=>{
          e.preventDefault();
          if(!validateAll()) return;
          const msg = buildMessage();
          const url = `https://wa.me/${HOTEL_WHATSAPP}?text=${encodeURIComponent(msg)}`;
          window.open(url, '_blank');
          closeModal();
          showToast('📩 تم فتح واتساب لإرسال الحجز');
        });



        // Expose booking modal opener (used by offer modal)
        window.EH = window.EH || {};
        window.EH.openBookingModal = openModal;

        // Back to top
        const backTopBtn = document.querySelector('.back-to-top');
        if(backTopBtn){
          backTopBtn.addEventListener('click', ()=>{
            try{ window.scrollTo({top:0, behavior:'smooth'}); }
            catch(e){ window.scrollTo(0,0); }
          });
        }

        // Theme toggle (html[data-theme])
        const themeBtn = document.querySelector('.theme-toggle');
        const rootEl = document.documentElement;
        function applyTheme(t){
          const theme = (t==='light') ? 'light' : 'dark';
          rootEl.setAttribute('data-theme', theme);
          try{ localStorage.setItem('eh_theme', theme); }catch(e){}
        }
        const storedTheme = (()=>{ try{ return localStorage.getItem('eh_theme'); }catch(e){ return null; } })();
        if(!rootEl.getAttribute('data-theme')) applyTheme(storedTheme || 'dark');
        if(themeBtn){
          themeBtn.addEventListener('click', ()=>{
            const cur = rootEl.getAttribute('data-theme') || 'dark';
            applyTheme(cur==='dark' ? 'light' : 'dark');
          });
        }

        // Language toggle (simple AR/EN switch + direction)
        const langBtn = document.querySelector('.lang-toggle');
        const langLabel = langBtn ? langBtn.querySelector('span') : null;
        const TEXT_MAP = [
          { sel: '.hero-title', ar: 'فندق ايسن السياحي', en: 'Essen Tourist Hotel' },
          { sel: '#rooms .section-title', ar: 'أنواع الإقامة', en: 'Rooms & Suites' },
          { sel: '#gallery .section-title', ar: 'الصور', en: 'Gallery' },
          { sel: '#location .section-title', ar: 'موقعنا', en: 'Location' },
          { sel: '#contact .section-title', ar: 'التواصل', en: 'Contact' },
          { sel: '.hero-buttons .btn.btn-primary', ar: 'احجز الآن', en: 'Book now' },
          { sel: '.hero-buttons .btn.btn-secondary', ar: 'الموقع على الخريطة', en: 'View on map' },
          { sel: '.bottom-sticky-bar .sticky-btn.book span', ar: 'حجز', en: 'Book' },
          { sel: '.bottom-sticky-bar .sticky-btn.call span', ar: 'اتصال', en: 'Call' },
          { sel: '.footer-links', ar: 'تم تصميم هذا الموقع بواسطة ', en: 'Website designed by ' },
        ];
        function setLanguage(lang){
          const L = (lang==='en') ? 'en' : 'ar';
          rootEl.setAttribute('lang', L);
          rootEl.setAttribute('dir', L==='en' ? 'ltr' : 'rtl');
          if(langLabel) langLabel.textContent = (L==='en' ? 'AR' : 'EN');
          // Update mapped texts (only when selector matches)
          TEXT_MAP.forEach(item=>{
            const el = document.querySelector(item.sel);
            if(!el) return;
            if(item.sel==='.footer-links'){
              // Keep the link, only change the prefix text
              const a = el.querySelector('a');
              const name = a ? (a.textContent || '') : '';
              const prefix = (L==='en') ? item.en : item.ar;
              if(a){
                el.innerHTML = prefix + a.outerHTML;
              }else{
                el.textContent = prefix + name;
              }
              return;
            }
            el.textContent = (L==='en') ? item.en : item.ar;
          });
          // Room titles & buttons
          const rooms = [
            { key: 'royal', ar: 'الجناح الملكي', en: 'Royal Suite' },
            { key: 'grooms', ar: 'غرف عرسان', en: 'Grooms Room' },
            { key: 'family', ar: 'غرف عائلية', en: 'Family Room' },
          ];
          rooms.forEach((r,i)=>{
            const card = document.querySelectorAll('.room-card')[i];
            if(!card) return;
            const title = card.querySelector('.room-title');
            if(title) title.textContent = (L==='en') ? r.en : r.ar;
            const details = card.querySelector('.offer-details-btn');
            if(details) details.textContent = (L==='en') ? 'Offer details' : 'تفاصيل العرض';
            const book = card.querySelector('.btn.btn-primary');
            if(book) book.textContent = (L==='en') ? 'Book now' : 'احجز الآن';
          });
          try{ localStorage.setItem('eh_lang', L); }catch(e){}
        }
        const storedLang = (()=>{ try{ return localStorage.getItem('eh_lang'); }catch(e){ return null; } })();
        setLanguage(storedLang || 'ar');
        if(langBtn){
          langBtn.addEventListener('click', ()=>{
            const cur = rootEl.getAttribute('lang') || 'ar';
            setLanguage(cur==='ar' ? 'en' : 'ar');
          });
        }

        // Offer details modal (same style as booking modal)
        const offerModal = document.getElementById('offerModal');
        const offerContent = offerModal ? offerModal.querySelector('.booking-content') : null;
        const offerClose = offerModal ? offerModal.querySelector('.offer-close') : null;
        const offerFavBtn = document.getElementById('offerFavBtn');
        const offerShareBtn = document.getElementById('offerShareBtn');
        const offerBadge = document.getElementById('offerBadge');
        const offerTitle = document.getElementById('offerTitle');
        const offerMainImg = document.getElementById('offerMainImg');
        const offerDots = document.getElementById('offerDots');
        const offerSpecs = document.getElementById('offerSpecs');
        const offerBookNow = document.getElementById('offerBookNow');
        const offerWhatsApp = document.getElementById('offerWhatsApp');
        let offerIdx = 0;
        let currentOfferKey = 'royal';

        const OFFER_DATA = {
          royal: {
            badge: 'ROYAL',
            titleAr: 'الجناح الملكي',
            titleEn: 'Royal Suite',
            stayType: 'جناح ملكي',
            peopleAr: '3-5 أشخاص',
            peopleEn: '3-5 guests',
            bathroomsAr: '2 حمام',
            bathroomsEn: '2 bathrooms',
            areaAr: '45 م²',
            areaEn: '45 m²',
            services: ['موقف سيارات خارجي','بقالة','واي فاي مجاني','شاشة','خدمة عملاء للطلبات وقت الحجز مجاني','اطلالة رائعة'],
          },
          grooms: {
            badge: 'GROOMS',
            titleAr: 'غرفة عرسان',
            titleEn: 'Grooms Room',
            stayType: 'غرفة عرسان',
            peopleAr: '2-3 أشخاص',
            peopleEn: '2-3 guests',
            bathroomsAr: '1 حمام',
            bathroomsEn: '1 bathroom',
            areaAr: '30 م²',
            areaEn: '30 m²',
            services: ['موقف سيارات خارجي','بقالة','واي فاي مجاني','شاشة','خدمة عملاء للطلبات وقت الحجز مجاني','اطلالة رائعة'],
            grooms: true,
          },
          family: {
            badge: 'FAMILY',
            titleAr: 'غرفة عائلية',
            titleEn: 'Family Room',
            stayType: 'غرفة عائلية',
            peopleAr: '4-6 أشخاص',
            peopleEn: '4-6 guests',
            bathroomsAr: '1 حمام',
            bathroomsEn: '1 bathroom',
            areaAr: '40 م²',
            areaEn: '40 m²',
            services: ['موقف سيارات خارجي','بقالة','واي فاي مجاني','شاشة','خدمة عملاء للطلبات وقت الحجز مجاني','اطلالة رائعة'],
          }
        };

        function offerImages(key){
          const base = `assets/offers/${key}/`;
          const imgs = [];
          for(let i=1;i<=10;i++) imgs.push(base + String(i).padStart(2,'0') + '.webp');
          return imgs;
        }

        function getFavs(){
          try{ return JSON.parse(localStorage.getItem('eh_favs') || '[]'); }catch(e){ return []; }
        }
        function setFavs(arr){
          try{ localStorage.setItem('eh_favs', JSON.stringify(arr)); }catch(e){}
        }
        function isFav(key){
          return getFavs().includes(key);
        }
        function toggleFav(key){
          const favs = getFavs();
          const i = favs.indexOf(key);
          if(i>=0) favs.splice(i,1); else favs.push(key);
          setFavs(favs);
          updateFavUI(key);
          showToast(i>=0 ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة إلى المفضلة');
        }
        function updateFavUI(key){
          if(!offerFavBtn) return;
          offerFavBtn.classList.toggle('is-active', isFav(key));
          offerFavBtn.setAttribute('aria-pressed', isFav(key) ? 'true' : 'false');
        }

        function openOfferModal(key){
          if(!offerModal || !offerContent) return;
          currentOfferKey = key;
          offerIdx = 0;
          const data = OFFER_DATA[key] || OFFER_DATA.royal;
          const L = rootEl.getAttribute('lang') || 'ar';
          if(offerBadge) offerBadge.textContent = data.badge;
          if(offerTitle) offerTitle.textContent = (L==='en') ? data.titleEn : data.titleAr;
          updateFavUI(key);
          renderOffer();
          offerModal.hidden = false;
          offerModal.setAttribute('aria-hidden','false');
          document.body.classList.add('offer-modal-open');
          // update url state (no reload)
          try{
            const u = new URL(window.location.href);
            u.searchParams.set('offer', key);
            window.history.replaceState({}, '', u.toString());
          }catch(e){}
        }
        function closeOfferModal(){
          if(!offerModal) return;
          offerModal.hidden = true;
          offerModal.setAttribute('aria-hidden','true');
          document.body.classList.remove('offer-modal-open');
          try{
            const u = new URL(window.location.href);
            u.searchParams.delete('offer');
            window.history.replaceState({}, '', u.toString());
          }catch(e){}
        }

        function renderOffer(){
          const key = currentOfferKey;
          const data = OFFER_DATA[key] || OFFER_DATA.royal;
          const imgs = offerImages(key);
          const L = rootEl.getAttribute('lang') || 'ar';
          if(offerMainImg){
            offerMainImg.src = imgs[offerIdx];
            offerMainImg.alt = (L==='en') ? (data.titleEn + ' photo') : ('صورة ' + data.titleAr);
          }
          if(offerDots){
            offerDots.innerHTML = imgs.map((_,i)=>`<button class="dot ${i===offerIdx?'active':''}" type="button" aria-label="${i+1}"></button>`).join('');
            Array.from(offerDots.querySelectorAll('button')).forEach((b,i)=> b.addEventListener('click', ()=>{ offerIdx=i; renderOffer(); }));
          }
          if(offerSpecs){
            const people = (L==='en') ? data.peopleEn : data.peopleAr;
            const baths = (L==='en') ? data.bathroomsEn : data.bathroomsAr;
            const area = (L==='en') ? data.areaEn : data.areaAr;
            const capTitle = (L==='en') ? 'Capacity & Space' : 'السعة والمساحة';
            const servicesTitle = (L==='en') ? 'Services' : 'الخدمات';
            const policyTitle = (L==='en') ? 'Booking Policies' : 'شروط وسياسات الحجز';
            const policyPointsAr = [
              'إحضار البطاقة الشخصية لثلاثة أفراد على الأقل عند الحجز.',
              'الالتزام بنظافة الأثاث قبل المغادرة.'
            ];
            const policyPointsEn = [
              'Bring ID cards for at least 3 people when booking.',
              'Please keep the furniture clean before checkout.'
            ];
            const services = (data.services || []).map(s=>`<li><span class="bullet"></span>${s}</li>`).join('');
            const capList = `
              <li><span class="bullet"></span><span>${(L==='en')?'Guests':'عدد الأشخاص'}</span><strong>${people}</strong></li>
              <li><span class="bullet"></span><span>${(L==='en')?'Bathrooms':'الحمامات'}</span><strong>${baths}</strong></li>
              <li><span class="bullet"></span><span>${(L==='en')?'Area':'المساحة'}</span><strong>${area}</strong></li>
            `;
            const policyList = ((L==='en')?policyPointsEn:policyPointsAr)
              .map(t=>`<li><span class="bullet"></span>${t}</li>`).join('');

            // 3-section layout with quick nav (capacity, services, policies)
            offerSpecs.innerHTML = `
              <div class="offer-sections" role="navigation" aria-label="${(L==='en')?'Offer sections':'أقسام العرض'}">
                <button class="offer-section-btn is-active" type="button" data-to="cap">${capTitle}</button>
                <button class="offer-section-btn" type="button" data-to="services">${servicesTitle}</button>
                <button class="offer-section-btn" type="button" data-to="policy">${policyTitle}</button>
              </div>

              <div id="offerCap" class="offer-card offer-section">
                <div class="offer-card-title">${capTitle}</div>
                <ul class="offer-bullets offer-kvlist">${capList}</ul>
              </div>

              <div id="offerServices" class="offer-card offer-section" style="margin-top:14px;">
                <div class="offer-card-title">${servicesTitle}</div>
                <ul class="offer-bullets">${services}</ul>
              </div>

              <div id="offerPolicy" class="offer-card offer-section" style="margin-top:14px;">
                <div class="offer-card-title">${policyTitle}</div>
                <ul class="offer-bullets">${policyList}</ul>
              </div>
            `;

            // Wire up quick nav buttons
            const navBtns = Array.from(offerSpecs.querySelectorAll('.offer-section-btn'));
            navBtns.forEach(b=> b.addEventListener('click', ()=>{
              navBtns.forEach(x=> x.classList.remove('is-active'));
              b.classList.add('is-active');
              const to = b.getAttribute('data-to');
              const target = (to==='cap') ? offerSpecs.querySelector('#offerCap')
                : (to==='services') ? offerSpecs.querySelector('#offerServices')
                : offerSpecs.querySelector('#offerPolicy');
              if(target){
                target.scrollIntoView({behavior:'smooth', block:'start'});
              }
            }));
          }
        }

        // Offer modal events
        document.querySelectorAll('.offer-details-btn').forEach(btn=>{
          btn.addEventListener('click', (e)=>{
            e.preventDefault();
            const key = btn.getAttribute('data-offer') || 'royal';
            openOfferModal(key);
          });
        });
        if(offerClose) offerClose.addEventListener('click', closeOfferModal);
        if(offerModal) offerModal.addEventListener('click', (e)=>{ if(e.target===offerModal) closeOfferModal(); });
        document.addEventListener('keydown', (e)=>{ if(offerModal && !offerModal.hidden && e.key==='Escape') closeOfferModal(); });

        const prevOffer = offerModal ? offerModal.querySelector('[data-offer-prev]') : null;
        const nextOffer = offerModal ? offerModal.querySelector('[data-offer-next]') : null;
        if(prevOffer) prevOffer.addEventListener('click', ()=>{ offerIdx = (offerIdx-1+10)%10; renderOffer(); });
        if(nextOffer) nextOffer.addEventListener('click', ()=>{ offerIdx = (offerIdx+1)%10; renderOffer(); });

        if(offerFavBtn) offerFavBtn.addEventListener('click', ()=> toggleFav(currentOfferKey));

        if(offerShareBtn) offerShareBtn.addEventListener('click', async ()=>{
          try{
            const u = new URL(window.location.href);
            u.searchParams.set('offer', currentOfferKey);
            const url = u.toString();
            if(navigator.share){
              await navigator.share({ title: 'Essen Hotel', text: 'تفاصيل العرض', url });
            }else{
              await navigator.clipboard.writeText(url);
              showToast('تم نسخ رابط العرض');
            }
          }catch(e){
            showToast('تعذر مشاركة الرابط');
          }
        });

        if(offerWhatsApp) offerWhatsApp.addEventListener('click', ()=>{
          const data = OFFER_DATA[currentOfferKey] || OFFER_DATA.royal;
          const L = rootEl.getAttribute('lang') || 'ar';
          const title = (L==='en') ? data.titleEn : data.titleAr;
          const msg = `استفسار عن عرض: ${title}`;
          const wa = `https://wa.me/${HOTEL_WHATSAPP}?text=${encodeURIComponent(msg)}`;
          window.open(wa, '_blank');
        });

        if(offerBookNow) offerBookNow.addEventListener('click', ()=>{
          const data = OFFER_DATA[currentOfferKey] || OFFER_DATA.royal;
          // Prefill stay type if possible
          if(stayType){
            stayType.value = data.stayType;
            try{ stayType.dispatchEvent(new Event('change', {bubbles:true})); }catch(e){}
          }
          // Prefill grooms toggle
          if(data.grooms && toggleBtns && toggleBtns.length){
            toggleBtns.forEach(b=> b.classList.remove('active'));
            const yesBtn = toggleBtns.find(b=> (b.getAttribute('data-value')||'')==='نعم');
            if(yesBtn){ yesBtn.classList.add('active'); if(groomsHidden) groomsHidden.value='نعم'; }
          }
          closeOfferModal();
          openModal();
        });

        // Auto-open offer modal from URL (?offer=royal)
        try{
          const u = new URL(window.location.href);
          const key = u.searchParams.get('offer');
          if(key && OFFER_DATA[key]) openOfferModal(key);
        }catch(e){}


      })();


// ===== Gallery Slider (12 placeholder images) =====
(() => {
  const mainImg = document.getElementById('galleryMain');
  const dotsWrap = document.getElementById('galleryDots');
  const prevBtn = document.querySelector('[data-gallery-prev]');
  const nextBtn = document.querySelector('[data-gallery-next]');

  if (!mainImg || !dotsWrap || !prevBtn || !nextBtn) return;

  // ✅ لتغيير صور المعرض بسهولة:
  // 1) استبدل الصور داخل assets/gallery/ بنفس الأسماء.
  // 2) أو عدّل هذه المصفوفة (تقدر تزيد/تنقص عدد الصور).
  const GALLERY_IMAGES = Array.from({ length: 12 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return `assets/gallery/gallery-${n}.webp`;
  });

  let idx = 0;

  function renderDots() {
    dotsWrap.innerHTML = '';
    GALLERY_IMAGES.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot' + (i === idx ? ' active' : '');
      b.setAttribute('aria-label', `الانتقال للصورة ${i + 1}`);
      b.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(b);
    });
  }

  function goTo(i) {
    idx = (i + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    mainImg.style.opacity = '0';
    window.setTimeout(() => {
      mainImg.src = GALLERY_IMAGES[idx];
      mainImg.onload = () => { mainImg.style.opacity = '1'; };
      mainImg.onerror = () => { mainImg.style.opacity = '1'; };
    }, 120);
    renderDots();
  }

  prevBtn.addEventListener('click', () => goTo(idx - 1));
  nextBtn.addEventListener('click', () => goTo(idx + 1));

  // Swipe support (mobile)
  let startX = null;
  const slider = document.querySelector('[data-gallery]');
  slider.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const endX = e.changedTouches[0].clientX;
    const dx = endX - startX;
    startX = null;
    if (Math.abs(dx) < 40) return;
    // RTL: swipe left -> next, swipe right -> prev
    if (dx < 0) goTo(idx + 1);
    else goTo(idx - 1);
  }, { passive: true });

  // init
  mainImg.style.transition = 'opacity 180ms ease';
  goTo(0);
})();
