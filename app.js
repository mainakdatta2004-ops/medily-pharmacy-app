// ==========================================================================
// MEDILY INTERACTIVE PROTOTYPE CONTROLLER (3D & LOADED VERSION)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // --- UI Elements Cache ---
  const clockEl = document.getElementById('phone-clock');
  const navTabs = document.querySelectorAll('.nav-tab');
  const appViews = document.querySelectorAll('.app-view');
  const featureItems = document.querySelectorAll('.feature-item');
  const notificationToast = document.getElementById('app-notification');
  const notifTitle = document.getElementById('notification-title');
  const notifDesc = document.getElementById('notification-desc');
  const bottomSheet = document.getElementById('bottom-sheet');
  const bottomSheetBackdrop = document.getElementById('bottom-sheet-backdrop');
  const sheetBody = document.getElementById('sheet-body');
  const dynamicIsland = document.getElementById('phone-island');
  
  // Home elements
  const btnActionUpload = document.getElementById('btn-action-upload');
  const btnActionRefills = document.getElementById('btn-action-refills');
  const btnActionChat = document.getElementById('btn-action-chat');
  const notifBtn = document.getElementById('notif-btn');
  const carouselPrev = document.getElementById('carousel-prev');
  const carouselNext = document.getElementById('carousel-next');
  const carouselTrack = document.getElementById('offers-carousel-track');
  const viewAllMedsBtn = document.getElementById('view-all-meds-btn');
  const sheetCloseBtn = document.getElementById('sheet-close-btn');
  
  // Adherence elements
  const pillLogAtorvastatin = document.getElementById('pill-log-atorvastatin');
  const adherenceCircle = document.getElementById('adherence-circle');
  const adherencePercentage = document.getElementById('adherence-percentage');
  const adherenceStatusVal = document.getElementById('adherence-status-val');

  // Chat elements
  const chatMessagesContainer = document.getElementById('chat-messages-container');
  const chatTextInput = document.getElementById('chat-text-input');
  const chatSendBtn = document.getElementById('chat-send-btn');
  const chatQuickChips = document.querySelectorAll('.chat-chip');
  
  // Shop elements
  const cartCounter = document.getElementById('cart-counter');
  const shopCartBtn = document.getElementById('shop-cart-btn');
  let cartItems = []; // Shopping Cart List Store

  // --- Dynamic Time Updates ---
  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    if (clockEl) {
      clockEl.textContent = `${hours}:${minutes}`;
    }

    const bannerDateEl = document.getElementById('banner-today');
    if (bannerDateEl) {
      const options = { month: 'short', day: 'numeric', year: 'numeric' };
      bannerDateEl.textContent = now.toLocaleDateString('en-US', options);
    }
  }
  setInterval(updateClock, 60000);
  updateClock();

  // --- 3D Smartphone Mouse Tilt Interaction ---
  const scene3D = document.getElementById('phone-3d-scene');
  const frame3D = document.getElementById('phone-3d-frame');

  if (scene3D && frame3D) {
    scene3D.addEventListener('mousemove', (e) => {
      const rect = scene3D.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Rotations angles (-12 to 12 degrees max)
      const rotateX = ((centerY - y) / centerY) * 14;
      const rotateY = ((x - centerX) / centerX) * 16;
      
      frame3D.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(0.2deg)`;
      
      // Dynamic Shadow offset shifts opposite to cursor position
      const shadowX = -((x - centerX) / centerX) * 20;
      const shadowY = 30 + ((y - centerY) / centerY) * 15;
      frame3D.style.boxShadow = `${shadowX}px ${shadowY}px 60px rgba(15, 23, 42, 0.25), -30px 45px 80px -15px rgba(15, 23, 42, 0.3)`;
    });

    scene3D.addEventListener('mouseleave', () => {
      // Revert to stable premium aesthetic tilt
      frame3D.style.transform = `rotateX(6deg) rotateY(-10deg) rotateZ(1deg)`;
      frame3D.style.boxShadow = `-10px 20px 50px rgba(15, 23, 42, 0.22), -30px 45px 70px -15px rgba(15, 23, 42, 0.28)`;
    });
  }

  // --- Web Audio Synthesizer (Premium Chimes) ---
  function playSound(type) {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      if (type === 'chime') {
        // High quality triple chime
        const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
        notes.forEach((freq, idx) => {
          setTimeout(() => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.005, audioCtx.currentTime + 0.5);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.5);
          }, idx * 70);
        });
      } else if (type === 'flip') {
        // Card flip swoosh
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(120, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(280, audioCtx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      }
    } catch (e) {
      console.log('Audio Context not started.');
    }
  }

  // --- Dynamic Island Expansion Anim ---
  function triggerDynamicIsland(text) {
    if (!dynamicIsland) return;
    dynamicIsland.innerHTML = `<span style="color: white; font-size: 0.68rem; font-weight: 500; opacity: 0; transition: opacity 0.2s; white-space: nowrap; margin-right: 20px;">${text}</span><div class="island-camera"></div>`;
    dynamicIsland.classList.add('expand');
    
    setTimeout(() => {
      const label = dynamicIsland.querySelector('span');
      if (label) label.style.opacity = '1';
    }, 150);

    setTimeout(() => {
      const label = dynamicIsland.querySelector('span');
      if (label) label.style.opacity = '0';
      setTimeout(() => {
        dynamicIsland.classList.remove('expand');
        dynamicIsland.innerHTML = `<div class="island-camera"></div>`;
      }, 200);
    }, 3200);
  }

  // --- Notification Toast Controller ---
  let toastTimeout;
  function showToast(title, desc, type = 'default') {
    if (toastTimeout) clearTimeout(toastTimeout);
    
    notifTitle.textContent = title;
    notifDesc.textContent = desc;
    
    const iconContainer = notificationToast.querySelector('.notification-icon');
    if (type === 'mint') {
      iconContainer.innerHTML = '<i data-lucide="check-circle" style="color: var(--mint);"></i>';
      iconContainer.style.background = 'var(--mint-light)';
    } else if (type === 'chat') {
      iconContainer.innerHTML = '<i data-lucide="message-square" style="color: var(--primary);"></i>';
      iconContainer.style.background = 'var(--primary-light)';
    } else {
      iconContainer.innerHTML = '<i data-lucide="bell" style="color: var(--primary);"></i>';
      iconContainer.style.background = 'var(--primary-light)';
    }
    lucide.createIcons();

    notificationToast.classList.add('active');
    playSound('chime');
    triggerDynamicIsland(title);

    toastTimeout = setTimeout(() => {
      notificationToast.classList.remove('active');
    }, 4500);
  }

  // --- Bottom Sheet Controller ---
  function openBottomSheet(htmlContent) {
    sheetBody.innerHTML = htmlContent;
    bottomSheet.classList.add('active');
    lucide.createIcons();
  }

  function closeBottomSheet() {
    bottomSheet.classList.remove('active');
    setTimeout(() => {
      sheetBody.innerHTML = '';
    }, 300);
  }

  bottomSheetBackdrop.addEventListener('click', closeBottomSheet);
  if (sheetCloseBtn) {
    sheetCloseBtn.addEventListener('click', closeBottomSheet);
  }

  // --- Screen Switching & Tab Bar Controller ---
  function switchTab(tabId) {
    navTabs.forEach(tab => {
      if (tab.dataset.tab === tabId) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    appViews.forEach(view => {
      if (view.id === `view-${tabId}`) {
        view.classList.add('active');
        view.scrollTop = 0;
      } else {
        view.classList.remove('active');
      }
    });

    featureItems.forEach(item => {
      if (item.dataset.targetTab === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      switchTab(tab.dataset.tab);
    });
  });

  featureItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.dataset.targetTab;
      if (target === 'upload') {
        switchTab('home');
        triggerUploadPrescriptionFlow();
      } else if (target === 'refills') {
        switchTab('prescriptions');
      } else {
        switchTab(target);
      }
    });
  });

  btnActionRefills.addEventListener('click', () => switchTab('prescriptions'));
  viewAllMedsBtn.addEventListener('click', () => switchTab('prescriptions'));
  btnActionChat.addEventListener('click', () => switchTab('chat'));
  
  notifBtn.addEventListener('click', () => {
    showToast('Weekly Pharmacy Summary', 'Your refill request for Lisinopril is due in 7 days.', 'default');
  });

  if (carouselTrack) {
    let scrollPos = 0;
    const cardWidth = 230;
    
    carouselNext.addEventListener('click', () => {
      scrollPos += cardWidth;
      if (scrollPos > carouselTrack.scrollWidth - carouselTrack.clientWidth) {
        scrollPos = carouselTrack.scrollWidth - carouselTrack.clientWidth;
      }
      carouselTrack.scrollTo({ left: scrollPos, behavior: 'smooth' });
    });
    
    carouselPrev.addEventListener('click', () => {
      scrollPos -= cardWidth;
      if (scrollPos < 0) scrollPos = 0;
      carouselTrack.scrollTo({ left: scrollPos, behavior: 'smooth' });
    });
  }

  // --- ADHERENCE PILL TRACKER CONTROLLER (DYNAMIC) ---
  const pillLogList = document.querySelector('.pill-log-list');
  if (pillLogList) {
    pillLogList.addEventListener('click', (e) => {
      const item = e.target.closest('.pill-log-item');
      if (item) {
        item.classList.toggle('checked');
        updateAdherenceProgress();
        
        const name = item.querySelector('h5').textContent;
        const isChecked = item.classList.contains('checked');
        if (isChecked) {
          showToast('Medication Logged', `${name} taken.`, 'mint');
        } else {
          showToast('Medication Unchecked', `${name} set to active.`, 'default');
        }
      }
    });
  }

  function updateAdherenceProgress() {
    const items = document.querySelectorAll('.pill-log-item');
    const checkedItems = document.querySelectorAll('.pill-log-item.checked');
    const total = items.length;
    const checked = checkedItems.length;
    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
    
    if (adherenceCircle) {
      adherenceCircle.setAttribute('stroke-dasharray', `${pct}, 100`);
    }
    if (adherencePercentage) {
      adherencePercentage.textContent = `${pct}%`;
    }
    if (adherenceStatusVal) {
      adherenceStatusVal.textContent = `${pct}% Logged`;
      if (pct === 100) {
        adherenceStatusVal.style.background = 'var(--mint-light)';
        adherenceStatusVal.style.color = 'var(--mint)';
      } else {
        adherenceStatusVal.style.background = 'hsl(200, 90%, 93%)';
        adherenceStatusVal.style.color = 'var(--primary)';
      }
    }
  }
  
  // Initialize progress bar calculations on load
  updateAdherenceProgress();

  // --- UPLOAD PRESCRIPTION WORKFLOW ---
  btnActionUpload.addEventListener('click', triggerUploadPrescriptionFlow);
  const miniUploadTrigger = document.getElementById('mini-upload-trigger');
  if (miniUploadTrigger) {
    miniUploadTrigger.addEventListener('click', triggerUploadPrescriptionFlow);
  }

  function triggerUploadPrescriptionFlow() {
    const uploadSheetContent = `
      <div class="modal-header">
        <i data-lucide="file-up" class="blue"></i>
        <h3>Upload Prescription</h3>
        <p>Take a photo or upload an image of your prescription document.</p>
      </div>
      
      <div class="upload-dropzone" id="prescription-drop-area">
        <i data-lucide="camera"></i>
        <p>Tap to take photo or browse library</p>
        <span class="upload-dropzone-sub">Supports JPEG, PNG, PDF up to 10MB</span>
        <input type="file" id="file-uploader" style="display:none;" accept="image/*,application/pdf">
      </div>

      <div class="upload-progress-container" id="upload-progress-box">
        <div class="progress-loader-ring">
          <div class="progress-spinner"></div>
        </div>
        <div class="progress-step-text" id="progress-status-label">Uploading document...</div>
        <div class="progress-details" id="progress-sub-label">Sending securely to HIPAA servers</div>
      </div>
    `;

    openBottomSheet(uploadSheetContent);

    const dropArea = document.getElementById('prescription-drop-area');
    const fileUploader = document.getElementById('file-uploader');
    const progressBox = document.getElementById('upload-progress-box');
    const statusLabel = document.getElementById('progress-status-label');
    const subLabel = document.getElementById('progress-sub-label');

    dropArea.addEventListener('click', () => {
      fileUploader.click();
    });

    fileUploader.addEventListener('change', () => {
      if (fileUploader.files.length > 0) {
        dropArea.style.display = 'none';
        progressBox.style.display = 'flex';

        setTimeout(() => {
          statusLabel.textContent = "Scanning prescription details...";
          subLabel.textContent = "Extracting doctor signature and medication strength";
          
          setTimeout(() => {
            statusLabel.textContent = "Verifying with insurer...";
            subLabel.textContent = "Checking co-pay and deductibles for Metformin 500mg";
            
            setTimeout(() => {
              statusLabel.textContent = "Approval complete!";
              subLabel.textContent = "Adding medication to your medical dashboard";

              setTimeout(() => {
                closeBottomSheet();
                showToast('Prescription Verified', 'Metformin 500mg added successfully.', 'mint');
                addNewMedicationToDashboard('Metformin 500mg', 'Take 1 tablet twice daily with meals', '5 refills left');
              }, 1200);

            }, 1800);
          }, 1800);
        }, 1500);
      }
    });
  }

  function addNewMedicationToDashboard(name, schedule, refills) {
    const medStack = document.querySelector('.medications-stack');
    const newCard = document.createElement('div');
    newCard.className = 'med-card';
    newCard.setAttribute('data-med-id', 'metformin');
    newCard.innerHTML = `
      <div class="med-status-indicator active" style="background: var(--primary);"></div>
      <div class="med-icon-box"><i data-lucide="pocket"></i></div>
      <div class="med-details">
        <h4>${name}</h4>
        <p class="med-due-date">Due Tomorrow &bull; <span class="refills-left">${refills}</span></p>
      </div>
      <i data-lucide="chevron-right" class="med-chevron"></i>
    `;
    if (medStack) {
      medStack.prepend(newCard);
    }
    
    // Bind detail dialog to the new card
    newCard.addEventListener('click', () => {
      openPrescriptionDetailsSheet('metformin', name, 'Rx #901725', 'Take 1 tablet twice daily with meals.', '5 refills remaining');
    });

    const rxList = document.querySelector('.prescription-list');
    const rxId = 'metformin';
    const newRxCard = document.createElement('div');
    newRxCard.className = 'rx-card';
    newRxCard.id = `rx-${rxId}`;
    newRxCard.innerHTML = `
      <div class="rx-header">
        <div class="rx-header-left rx-details-trigger" data-med-id="metformin">
          <h3>${name}</h3>
          <p class="rx-meta">Rx #901725 &bull; Newly verified prescription</p>
        </div>
        <span class="rx-refill-badge">${refills}</span>
      </div>
      <div class="rx-schedule">
        <i data-lucide="clock"></i> ${schedule}
      </div>
      <div class="refill-status-bar" id="status-${rxId}">
        <div class="status-steps">
          <div class="step active"><span class="step-dot"></span><span>Ordered</span></div>
          <div class="step"><span class="step-dot"></span><span>Preparing</span></div>
          <div class="step"><span class="step-dot"></span><span>Delivering</span></div>
        </div>
      </div>
      <div class="rx-actions" id="actions-${rxId}">
        <button class="btn-refill-submit primary-btn" data-med="${name}" data-id="${rxId}">
          <i data-lucide="refresh-cw"></i> Request Fast Refill
        </button>
      </div>
    `;
    if (rxList) {
      rxList.prepend(newRxCard);
    }

    // Bind details click
    newRxCard.querySelector('.rx-details-trigger').addEventListener('click', () => {
      openPrescriptionDetailsSheet('metformin', name, 'Rx #901725', 'Take 1 tablet twice daily with meals.', '5 refills remaining');
    });

    const refillBtn = newRxCard.querySelector('.btn-refill-submit');
    if (refillBtn) {
      refillBtn.addEventListener('click', () => {
        triggerRefillFlow(name, rxId);
      });
    }

    // Append to adherence pill tracker list dynamically
    const pillList = document.querySelector('.pill-log-list');
    if (pillList) {
      const newPillItem = document.createElement('div');
      newPillItem.className = 'pill-log-item';
      newPillItem.setAttribute('data-pill-id', 'metformin');
      newPillItem.innerHTML = `
        <div class="pill-log-checkbox"><i data-lucide="check" class="check-icon"></i></div>
        <div class="pill-log-info">
          <h5>${name}</h5>
          <p>Scheduled 12:00 PM (Noon)</p>
        </div>
      `;
      pillList.appendChild(newPillItem);
      updateAdherenceProgress(); // Recalibrate progress indicator
    }

    lucide.createIcons();
  }

  // --- PRESCRIPTION DETAILED DIALOG MODAL ---
  const rxDetailTriggers = document.querySelectorAll('.rx-details-trigger');
  rxDetailTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const medId = trigger.dataset.medId;
      if (medId === 'atorvastatin') {
        openPrescriptionDetailsSheet('atorvastatin', 'Atorvastatin 20mg', 'Rx #492810', 'Take 1 tablet daily at bedtime.', '2 refills remaining');
      } else if (medId === 'lisinopril') {
        openPrescriptionDetailsSheet('lisinopril', 'Lisinopril 10mg', 'Rx #583721', 'Take 1 tablet daily in the morning.', '3 refills remaining');
      }
    });
  });

  const homeMedCards = document.querySelectorAll('.med-card');
  homeMedCards.forEach(card => {
    card.addEventListener('click', () => {
      const medId = card.dataset.medId;
      if (medId === 'atorvastatin') {
        openPrescriptionDetailsSheet('atorvastatin', 'Atorvastatin 20mg', 'Rx #492810', 'Take 1 tablet daily at bedtime.', '2 refills remaining');
      } else if (medId === 'lisinopril') {
        openPrescriptionDetailsSheet('lisinopril', 'Lisinopril 10mg', 'Rx #583721', 'Take 1 tablet daily in the morning.', '3 refills remaining');
      }
    });
  });

  function openPrescriptionDetailsSheet(id, name, rxNum, sched, refills) {
    const detailsHtml = `
      <div class="modal-header">
        <i data-lucide="pocket" class="blue"></i>
        <h3>Medication Profile</h3>
        <p>${name}</p>
      </div>
      
      <div class="rx-details-body">
        <div class="rx-detail-info-grid">
          <div class="rx-info-item">
            <span class="rx-info-lbl">Rx Number</span>
            <span class="rx-info-val">${rxNum}</span>
          </div>
          <div class="rx-info-item">
            <span class="rx-info-lbl">Status</span>
            <span class="rx-info-val" style="color:var(--mint)">Active</span>
          </div>
          <div class="rx-info-item">
            <span class="rx-info-lbl">Refills Left</span>
            <span class="rx-info-val">${refills}</span>
          </div>
          <div class="rx-info-item">
            <span class="rx-info-lbl">Co-Pay cost</span>
            <span class="rx-info-val">$0.00 (Covered)</span>
          </div>
        </div>

        <div class="rx-detail-section-title">Schedule Instructions</div>
        <p class="rx-detail-paragraph"><i data-lucide="clock" style="width:14px; display:inline; margin-right:4px;"></i> ${sched}</p>

        <div class="rx-detail-section-title">Warnings & Side Effects</div>
        <p class="rx-detail-paragraph">Avoid drinking grapefruit juice while taking this medication. Contact your doctor immediately if you experience unexplained muscle pain, tenderness, or weakness.</p>

        <div class="rx-detail-section-title">Prescribing Physician</div>
        <div class="rx-detail-info-grid">
          <div class="rx-info-item">
            <span class="rx-info-lbl">Doctor</span>
            <span class="rx-info-val">Dr. Angela Reed</span>
          </div>
          <div class="rx-info-item">
            <span class="rx-info-lbl">Clinic</span>
            <span class="rx-info-val">Serenity Clinic</span>
          </div>
        </div>

        <div class="rx-detail-section-title">Refill History Log</div>
        <div class="rx-history-log">
          <div class="rx-history-item">
            <div class="rx-history-left"><i data-lucide="check-circle"></i><span>Refilled & Shipped</span></div>
            <span class="rx-history-date">Sept 28, 2023</span>
          </div>
          <div class="rx-history-item">
            <div class="rx-history-left"><i data-lucide="check-circle"></i><span>Refilled & Shipped</span></div>
            <span class="rx-history-date">Aug 28, 2023</span>
          </div>
        </div>
      </div>
    `;

    openBottomSheet(detailsHtml);
  }

  // --- REFILL PRESCRIPTION FLOW ---
  const refillButtons = document.querySelectorAll('.btn-refill-submit');
  refillButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const medName = btn.dataset.med;
      const rxId = btn.dataset.id;
      triggerRefillFlow(medName, rxId);
    });
  });

  function triggerRefillFlow(medName, rxId) {
    const refillSheetContent = `
      <div class="modal-header">
        <i data-lucide="refresh-cw" class="mint"></i>
        <h3>Confirm Refill Request</h3>
        <p>You are requesting a refill for ${medName}.</p>
      </div>
      
      <div class="refill-confirmation">
        <div class="confirm-item">
          <span class="confirm-label">Medication</span>
          <span class="confirm-val">${medName}</span>
        </div>
        <div class="confirm-item">
          <span class="confirm-label">Co-Pay / Cost</span>
          <span class="confirm-val">$0.00 (Fully Insured)</span>
        </div>
        <div class="confirm-item">
          <span class="confirm-label">Delivery Address</span>
          <span class="confirm-val">128 Oak St, Apt 4B</span>
        </div>
        <div class="confirm-item">
          <span class="confirm-label">Estimated Delivery</span>
          <span class="confirm-val" style="color: var(--mint)">Tomorrow by 5:00 PM</span>
        </div>

        <button class="primary-btn" id="confirm-refill-btn" style="background: var(--mint); margin-top: 15px;">
          <i data-lucide="truck"></i> Confirm & Ship Refill
        </button>
      </div>
    `;

    openBottomSheet(refillSheetContent);

    document.getElementById('confirm-refill-btn').addEventListener('click', () => {
      closeBottomSheet();
      
      const statusBar = document.getElementById(`status-${rxId}`);
      const actionsArea = document.getElementById(`actions-${rxId}`);
      
      if (statusBar) {
        statusBar.style.display = 'block';
      }
      if (actionsArea) {
        actionsArea.innerHTML = `<span style="font-size:0.75rem; color: var(--mint); font-weight:700; display:flex; align-items:center; gap:4px;"><i data-lucide="truck" style="width:14px;"></i> Out for delivery</span>`;
      }
      lucide.createIcons();

      showToast('Refill Placed', `Order confirmed for ${medName}.`, 'mint');

      setTimeout(() => {
        const steps = statusBar.querySelectorAll('.step');
        if (steps.length > 1) {
          steps[1].classList.add('active');
          triggerDynamicIsland(`Preparing ${medName.split(' ')[0]} Refill`);
        }
        
        setTimeout(() => {
          if (steps.length > 2) {
            steps[2].classList.add('active');
            showToast('Refill Shipped', `${medName} is out for delivery.`, 'mint');
          }
        }, 10000);
      }, 5000);
    });
  }

  // --- 3D FLIPPABLE INSURANCE CARD ---
  const insCard = document.getElementById('insurance-card');
  if (insCard) {
    insCard.addEventListener('click', () => {
      insCard.classList.toggle('flipped');
      playSound('flip');
    });
  }

  // --- SHOPPING CART & FULL CHECKOUT SYSTEM ---
  const addToCartButtons = document.querySelectorAll('.addToCartBtn');
  addToCartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const itemName = btn.dataset.item;
      const itemPrice = parseFloat(btn.dataset.price || '0');
      
      // Store item in cart
      cartItems.push({ name: itemName, price: itemPrice });
      
      cartCounter.textContent = cartItems.length;
      cartCounter.classList.add('pulse-anim');
      setTimeout(() => {
        cartCounter.classList.remove('pulse-anim');
      }, 500);

      showToast('Item Added to Cart', `${itemName} has been added.`, 'mint');
    });
  });

  // Clicking cart trigger icon opens checkout invoice bottom sheet
  if (shopCartBtn) {
    shopCartBtn.addEventListener('click', () => {
      openCheckoutModal();
    });
  }

  function openCheckoutModal() {
    let modalBodyHtml = '';
    
    if (cartItems.length === 0) {
      modalBodyHtml = `
        <div class="empty-cart-state">
          <i data-lucide="shopping-bag"></i>
          <h4>Your bag is empty</h4>
          <p style="font-size:0.75rem; margin-top:4px;">Browse our wellness catalog and add supplements or skincare to check out.</p>
        </div>
      `;
    } else {
      let itemsRows = '';
      let subtotal = 0;
      
      cartItems.forEach((item, idx) => {
        subtotal += item.price;
        itemsRows += `
          <div class="cart-item-row">
            <div>
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
              <button class="cart-qty-btn remove-cart-item" data-index="${idx}"><i data-lucide="trash-2" style="width:12px; color:hsl(350,80%,50%)"></i></button>
            </div>
          </div>
        `;
      });

      const tax = subtotal * 0.08;
      const insDiscount = subtotal * 0.85; // 85% insurance coverage discount!
      const grandTotal = subtotal + tax - insDiscount;

      modalBodyHtml = `
        <div class="modal-header">
          <i data-lucide="shopping-bag" class="blue"></i>
          <h3>Secure Checkout</h3>
          <p>Medily Pharmacy & Wellness Shop</p>
        </div>
        
        <div class="checkout-body">
          <div class="cart-items-list">
            ${itemsRows}
          </div>

          <div class="checkout-totals-box">
            <div class="checkout-row">
              <span class="confirm-label">Subtotal</span>
              <span class="confirm-val">$${subtotal.toFixed(2)}</span>
            </div>
            <div class="checkout-row" style="color:var(--mint)">
              <span class="confirm-label" style="color:var(--mint)">Rx Insurance Coverage (85%)</span>
              <span class="confirm-val">-$${insDiscount.toFixed(2)}</span>
            </div>
            <div class="checkout-row">
              <span class="confirm-label">Estimated Tax (8%)</span>
              <span class="confirm-val">$${tax.toFixed(2)}</span>
            </div>
            <div class="checkout-row total">
              <span>Grand Total</span>
              <span>$${grandTotal < 0 ? '0.00' : grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button class="primary-btn" id="btn-submit-order" style="background: var(--primary); margin-top: 10px;">
            <i data-lucide="lock"></i> Place Secure Order
          </button>
        </div>
      `;
    }

    openBottomSheet(modalBodyHtml);

    // Bind delete action
    const deleteBtns = document.querySelectorAll('.remove-cart-item');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(btn.dataset.index);
        cartItems.splice(index, 1);
        cartCounter.textContent = cartItems.length;
        
        // Re-open/Refresh modal
        openCheckoutModal();
      });
    });

    // Bind Submit secure order action
    const submitOrderBtn = document.getElementById('btn-submit-order');
    if (submitOrderBtn) {
      submitOrderBtn.addEventListener('click', () => {
        // Render order processing animations inside the bottom sheet
        const sheetContent = document.querySelector('.bottom-sheet-content');
        sheetBody.innerHTML = `
          <div class="upload-progress-container" style="display:flex;">
            <div class="progress-loader-ring">
              <div class="progress-spinner"></div>
            </div>
            <div class="progress-step-text" id="order-status-lbl">Authorizing co-pay...</div>
            <div class="progress-details">Connecting to secure gateway</div>
          </div>
        `;
        
        setTimeout(() => {
          const lbl = document.getElementById('order-status-lbl');
          if (lbl) lbl.textContent = "Verifying insurance benefits...";
          
          setTimeout(() => {
            // Success layout
            sheetBody.innerHTML = `
              <div class="modal-header">
                <i data-lucide="check-circle" class="mint" style="width:52px; height:52px;"></i>
                <h3>Order Confirmed!</h3>
                <p>Rx Order #827103-W</p>
              </div>
              <div class="refill-confirmation" style="text-align:center;">
                <p style="font-size:0.8rem; color:var(--dark-muted); line-height:1.4;">Thank you, Sarah! Your wellness order has been successfully placed. Your delivery is scheduled for tomorrow by 5:00 PM.</p>
                <button class="primary-btn" id="close-success-btn" style="background: var(--mint); margin-top:15px;">Done</button>
              </div>
            `;
            lucide.createIcons();
            
            // Clear shopping cart state
            cartItems = [];
            cartCounter.textContent = 0;
            
            showToast('Order Placed!', 'Receipt generated in Account.', 'mint');

            document.getElementById('close-success-btn').addEventListener('click', () => {
              closeBottomSheet();
            });

          }, 1500);
        }, 1200);

      });
    }
  }

  // --- 24/7 CHAT SYSTEM & QUICK PROMPT CHIPS ---
  if (chatSendBtn) {
    chatSendBtn.addEventListener('click', submitChatMessage);
    chatTextInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') submitChatMessage();
    });
  }

  function submitChatMessage() {
    const text = chatTextInput.value.trim();
    if (!text) return;
    
    appendChatMessage('user', text);
    chatTextInput.value = '';
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    showPharmacistTypingIndicator(text);
  }

  // Quick Action chips clicking submits prompt automatically
  chatQuickChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const promptText = chip.dataset.prompt;
      appendChatMessage('user', promptText);
      showPharmacistTypingIndicator(promptText);
    });
  });

  function appendChatMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}-message`;
    msgDiv.innerHTML = `
      <div class="message-content">
        <p>${text}</p>
      </div>
    `;
    chatMessagesContainer.appendChild(msgDiv);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  }

  function showPharmacistTypingIndicator(userInput) {
    // Prevent multiple indicators
    const existingTyping = chatMessagesContainer.querySelector('.typing-indicator-bubble');
    if (existingTyping) existingTyping.remove();

    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'message agent-message typing-indicator-bubble';
    typingIndicator.innerHTML = `
      <div class="message-content" style="background:#fff; box-shadow: 0 2px 6px rgba(0,0,0,0.02); padding: 8px 12px; border-radius: var(--border-radius-md); border-bottom-left-radius: 2px;">
        <div class="typing-dots">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `;
    chatMessagesContainer.appendChild(typingIndicator);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;

    // Process context-aware response
    let replyText = "I'm checking your account profile and prescription records right now. Could you please specify which medication you are inquiring about?";
    const query = userInput.toLowerCase();

    if (query.includes('metformin') || query.includes('status')) {
      replyText = "Your newly uploaded Metformin 500mg prescription was successfully verified by insurer BlueShield Gold. Refill progress tracker is now active under your Prescriptions list.";
    } else if (query.includes('side effect') || query.includes('lisinopril') || query.includes('cough')) {
      replyText = "Lisinopril 10mg can occasionally cause a dry, hacking cough. Avoid taking supplements rich in Potassium while on Lisinopril. Let me know if the cough becomes troublesome so I can alert your physician.";
    } else if (query.includes('dose') || query.includes('dosage') || query.includes('atorvastatin')) {
      replyText = "Sarah, your current dosage is Atorvastatin 20mg once daily at bedtime. Any changes in dosage strength would require an electronic prescription update from Dr. Angela Reed.";
    } else if (query.includes('insurance') || query.includes('copay') || query.includes('carrier') || query.includes('group')) {
      replyText = "We accept all major PPO, HMO, and Medicare plans. Your BlueShield Gold coverage co-pay is currently $0.00 for active generics. You can access card credentials (RxBIN 610014, PCN MEDILY1) on the card back in your Account tab.";
    } else if (query.includes('shipping') || query.includes('delivery') || query.includes('courier')) {
      replyText = "We hand-deliver all prescriptions for free within a 15-mile radius. Once prepared, deliveries usually arrive at your address within 2-4 hours. You can request a ship order now.";
    } else if (query.includes('refill') || query.includes('request')) {
      replyText = "You can request refills in one click from the Prescriptions tab. Once requested, your order status is tracked live from pharmacist verification to delivery.";
    } else if (query.includes('hi') || query.includes('hello') || query.includes('hey')) {
      replyText = "Hello Sarah! I'm Dr. Liam, your clinical pharmacist. How can I assist you with your medication dosage schedules or health inquiries today?";
    } else if (query.includes('thank') || query.includes('thanks')) {
      replyText = "You are very welcome, Sarah! We are available 24/7. Don't hesitate to reach out if you have any other wellness or dosage questions. Have a wonderful day!";
    }

    setTimeout(() => {
      const bubble = chatMessagesContainer.querySelector('.typing-indicator-bubble');
      if (bubble) bubble.remove();

      appendChatMessage('agent', replyText);
      showToast('Dr. Liam Fletcher', 'Replied in Pharmacist Chat', 'chat');
    }, 2000);
  }
});
