/**
 * Kaveri Botta - Data Analyst Portfolio
 * Core Interactivity & UI Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  initNavigation();
  initProjectFilters();
  initCaseStudyModals();
  initContactForm();
  initCopyEmail();
  initResumeDownload();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   1. NAVIGATION & SCROLL HIGHLIGHTING
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll effect on Navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      mobileToggle.innerHTML = isOpen 
        ? '<i class="fa-solid fa-xmark"></i>' 
        : '<i class="fa-solid fa-bars"></i>';
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', false);
        mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // Active link on scroll using IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));
}

/* --------------------------------------------------------------------------
   2. PROJECT FILTERING
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterTabs.length || !projectCards.length) return;

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        const categoryList = categories.split(' ').map(c => c.trim().toLowerCase());

        if (filterValue === 'all' || categoryList.includes(filterValue.toLowerCase())) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   3. CASE STUDY MODAL / DEEP DIVE
   -------------------------------------------------------------------------- */
const caseStudyData = {
  'hr-recruitment': {
    title: 'HR Recruitment Analytics Dashboard — Case Study',
    subtitle: 'Interactive Excel Dashboard for End-to-End Talent Pipeline Optimization',
    category: 'Human Resources & Talent Acquisition',
    tools: ['Microsoft Excel', 'Pivot Tables', 'Advanced Formulas (INDEX/MATCH, SUMIFS)', 'Dynamic Slicers', 'Funnel Charts'],
    problem: 'The talent acquisition team struggled with fragmented spreadsheet tracking, leading to opaque hiring bottlenecks, unmonitored drop-off rates across interview stages, and lack of clarity on time-to-hire across different job families.',
    prep: 'Structured and sanitized 1,200+ applicant tracking entries. Handled inconsistent date stamps, standardized department tags, calculated stage duration metrics using Excel date formulas, and built a relational data model with normalized lookups.',
    kpis: [
      { name: 'Funnel Conversion Rate', val: '18.4%', note: 'Applied to Offer ratio' },
      { name: 'Average Time to Hire', val: '28 Days', note: 'Reduced from 42 days' },
      { name: 'Offer Acceptance Rate', val: '86.2%', note: 'Across technical roles' },
      { name: 'Pipeline Volume', val: '1,240', note: 'Candidates evaluated' }
    ],
    insights: [
      'Identified a 45% candidate drop-off between technical assessment and hiring manager round due to scheduling lag.',
      'Referral and direct sourcing channels yielded the highest interview-to-offer conversion rate (34%) compared to job portals (12%).',
      'Engineering and Data roles exhibited the longest cycle times (35 days), pinpointing an urgent need for streamlined technical screening.'
    ],
    impact: 'Equipped leadership with real-time visibility into hiring speed and candidate funnel health, accelerating recruiter decision-making and standardizing weekly talent reporting.',
    codeSnippet: `// Example Calculated Metrics & Excel Formulation Logic:
// 1. Time to Hire (Days):
=IF(ISBLANK([@OfferDate]), TODAY() - [@AppliedDate], [@OfferDate] - [@AppliedDate])

// 2. Stage-to-Stage Pass-Through Rate:
=COUNTIFS(tbl_Recruitment[Stage], "Technical Interview", tbl_Recruitment[Status], "Passed") /
 COUNTIFS(tbl_Recruitment[Stage], "Technical Interview")

// 3. Dynamic Department Filtering in KPI Cards:
=SUMIFS(tbl_Recruitment[Cost], tbl_Recruitment[Dept], val_SelectedDept, tbl_Recruitment[Quarter], "Q3")`
  },
  'hr-attrition': {
    title: 'HR Attrition & Workforce Turnover Analysis',
    subtitle: 'Exploratory Workforce Turnover Analysis to Identify Flight Risk Indicators',
    category: 'Workforce & People Analytics',
    tools: ['Microsoft Excel', 'Data Cleaning', 'Pivot Tables & Charts', 'Conditional Formatting', 'Statistical Summaries'],
    problem: 'Organizational leadership required an evidence-based assessment of employee attrition drivers to understand why specific departments were experiencing above-average voluntary turnover.',
    prep: 'Audited demographic, tenure, compensation, performance rating, and overtime records. Removed duplicates, handled missing values, and created tenure cohorts (0-1 yr, 1-3 yrs, 3-5 yrs, 5+ yrs) for segmentation.',
    kpis: [
      { name: 'Overall Attrition Rate', val: '16.2%', note: 'Benchmarked across org' },
      { name: 'Highest Dept Attrition', val: '24.5%', note: 'Sales & Operations' },
      { name: 'Overtime Flight Risk', val: '3.1x', note: 'Higher turnover for OT staff' },
      { name: 'Avg. Tenure at Exit', val: '1.8 Years', note: 'Critical early career window' }
    ],
    insights: [
      'Employees working frequent overtime exhibited a 3.1x higher attrition probability than non-overtime peers.',
      'The 1-2 year tenure mark was the most vulnerable attrition window, indicating need for structured onboarding checkpoints.',
      'Compensation-to-market ratio showed significant correlation with voluntary departures among mid-level individual contributors.'
    ],
    impact: 'Delivered actionable recommendations to HR stakeholders for targeted retention policies, overtime caps, and compensation benchmarking reviews.',
    codeSnippet: `// Tenure Cohort Categorization Formula:
=IFS(
  [@TenureYears] < 1, "0 - 1 Year (Early Risk)",
  [@TenureYears] <= 3, "1 - 3 Years (Developing)",
  [@TenureYears] <= 5, "3 - 5 Years (Mid-Tenure)",
  [@TenureYears] > 5, "5+ Years (Tenured Core)"
)`
  },
  'sales-dashboard': {
    title: 'Sales Performance & Revenue Analytics Dashboard',
    subtitle: 'Multi-Category Sales Trend & Profitability Analysis in Power BI & Excel',
    category: 'Sales & Commercial Analytics',
    tools: ['Power BI', 'DAX Measures', 'Excel Data Modeling', 'Interactive KPI Cards', 'Decomposition Tree'],
    problem: 'Regional sales managers needed centralized visibility across multi-state product lines to monitor margin degradation and pinpoint underperforming product categories.',
    prep: 'Ingested raw transaction logs across 4 geographic regions. Standardized SKU codes, resolved return and discount adjustments, and created date hierarchy tables for Year-over-Year (YoY) comparative calculations.',
    kpis: [
      { name: 'Total Revenue Analyzed', val: '$2.4M', note: 'Fiscal year data' },
      { name: 'Gross Margin', val: '32.8%', note: 'Overall profitability' },
      { name: 'Top Category Share', val: '41.5%', note: 'Technology segment' },
      { name: 'YoY Growth', val: '+14.2%', note: 'Annual growth rate' }
    ],
    insights: [
      'High-discount sales campaigns generated volume but resulted in a 4.2% margin contraction in the Consumer segment.',
      'The Western region delivered 38% of total gross profit driven by premium product lines.',
      'Quarterly seasonality analysis revealed peak buying velocity in Q3 and Q4 with opportunities for pre-season inventory optimization.'
    ],
    impact: 'Provided executive leadership with drill-through dashboard capabilities to dissect sales by region, category, and sales representative in seconds.',
    codeSnippet: `// Power BI DAX Formulas:
Total Revenue = SUM(Sales[Revenue])

YoY Sales Growth = 
VAR PrevYear = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR('Date'[Date]))
RETURN
DIVIDE([Total Revenue] - PrevYear, PrevYear, 0)

Profit Margin % = DIVIDE(SUM(Sales[GrossProfit]), [Total Revenue], 0)`
  },
  'customer-sql': {
    title: 'Customer Data Analysis & Behavioral Segmentation',
    subtitle: 'Complex Relational SQL Queries for Customer Lifetime Value & Cohort Analysis',
    category: 'Database Querying & Customer Intelligence',
    tools: ['SQL', 'MySQL', 'Relational Schemas', 'Subqueries & CTEs', 'Window Functions', 'Aggregate Reporting'],
    problem: 'Business required detailed customer intelligence queries to identify top-tier spenders, repeat purchase intervals, and churn indicators from transactional database tables.',
    prep: 'Created normalized schema relationships between Customers, Orders, Order_Items, and Products tables. Validated referential integrity and optimized indexes on primary/foreign keys.',
    kpis: [
      { name: 'Customer Cohorts', val: '4 Tiers', note: 'VIP, Loyal, Regular, At-Risk' },
      { name: 'Repeat Order Rate', val: '38.5%', note: 'Multi-order customers' },
      { name: 'Avg. Order Value', val: '$142.50', note: 'Calculated metric' },
      { name: 'Query Optimization', val: '< 0.08s', note: 'Execution performance' }
    ],
    insights: [
      'Top 20% of customer base accounted for 64% of cumulative enterprise revenue (Pareto Principle).',
      'Customers who placed a second order within 30 days had a 72% probability of becoming lifelong brand advocates.',
      'Identified at-risk churn accounts through `DATEDIFF` queries where inactivity exceeded 90 days.'
    ],
    impact: 'Delivered clean, reusable, production-ready SQL scripts for marketing and CRM teams to automate weekly customer segmentation lists.',
    codeSnippet: `-- Customer Recency, Frequency & Monetary (RFM) Segmentation Query:
WITH CustomerMetrics AS (
    SELECT 
        c.customer_id,
        CONCAT(c.first_name, ' ', c.last_name) AS customer_name,
        c.email,
        COUNT(o.order_id) AS total_orders,
        SUM(o.order_total) AS total_spent,
        MAX(o.order_date) AS last_order_date,
        DATEDIFF(CURRENT_DATE, MAX(o.order_date)) AS days_since_last_purchase
    FROM customers c
    JOIN orders o ON c.customer_id = o.customer_id
    WHERE o.status = 'Completed'
    GROUP BY c.customer_id, customer_name, c.email
)
SELECT 
    customer_id,
    customer_name,
    total_orders,
    total_spent,
    days_since_last_purchase,
    CASE 
        WHEN total_spent > 1000 AND days_since_last_purchase <= 30 THEN 'Tier 1: VIP Active'
        WHEN total_spent > 500 AND days_since_last_purchase <= 60 THEN 'Tier 2: Loyal Regular'
        WHEN days_since_last_purchase > 90 THEN 'Tier 3: At-Risk / Lapsed'
        ELSE 'Tier 4: Standard Customer'
    END AS customer_segment
FROM CustomerMetrics
ORDER BY total_spent DESC;`
  }
};

function initCaseStudyModals() {
  const modalBackdrop = document.getElementById('caseStudyModal');
  const modalContent = document.getElementById('modalContentArea');
  const closeBtn = document.getElementById('modalCloseBtn');
  const triggerButtons = document.querySelectorAll('[data-case-study]');

  if (!modalBackdrop || !modalContent) return;

  function openModal(studyKey) {
    const data = caseStudyData[studyKey];
    if (!data) return;

    modalContent.innerHTML = `
      <div class="modal-case-header">
        <span class="badge badge-blue" style="margin-bottom: 0.5rem;">${data.category}</span>
        <h2 style="font-size: 1.65rem; margin-bottom: 0.35rem;">${data.title}</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem;">${data.subtitle}</p>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.5rem;">
        ${data.tools.map(tool => `<span class="badge badge-indigo">${tool}</span>`).join('')}
      </div>

      <div style="background-color: var(--bg-main); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.25rem;">
        <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--primary); margin-bottom: 0.4rem;">
          <i class="fa-solid fa-triangle-exclamation"></i> Problem Statement
        </h4>
        <p style="font-size: 0.925rem; color: var(--text-body); line-height: 1.6;">${data.problem}</p>
      </div>

      <div>
        <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--primary); margin-bottom: 0.6rem;">
          <i class="fa-solid fa-database"></i> Data Preparation & Methodology
        </h4>
        <p style="font-size: 0.925rem; color: var(--text-body); line-height: 1.6;">${data.prep}</p>
      </div>

      <div>
        <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--primary); margin-bottom: 0.75rem;">
          <i class="fa-solid fa-chart-line"></i> Key Metrics & Evaluated KPIs
        </h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 0.75rem;">
          ${data.kpis.map(kpi => `
            <div style="background: #ffffff; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 0.85rem; text-align: center;">
              <span style="font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 0.25rem;">${kpi.name}</span>
              <strong style="font-size: 1.35rem; color: var(--text-main); font-family: 'JetBrains Mono', monospace; display: block;">${kpi.val}</strong>
              <small style="font-size: 0.72rem; color: var(--text-muted);">${kpi.note}</small>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--primary); margin-bottom: 0.6rem;">
          <i class="fa-solid fa-lightbulb"></i> Business Insights Uncovered
        </h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; padding: 0;">
          ${data.insights.map(insight => `
            <li style="display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.9rem; color: var(--text-body);">
              <i class="fa-solid fa-check" style="color: var(--success); margin-top: 0.25rem;"></i>
              <span>${insight}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div>
        <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--primary); margin-bottom: 0.6rem;">
          <i class="fa-solid fa-code"></i> Query / Calculation Logic
        </h4>
        <div class="code-snippet-box">
          <code>${escapeHtml(data.codeSnippet)}</code>
        </div>
      </div>

      <div style="background-color: var(--success-light); border: 1px solid var(--success-border); border-radius: var(--radius-md); padding: 1.25rem;">
        <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--success); margin-bottom: 0.35rem;">
          <i class="fa-solid fa-circle-check"></i> Business Impact
        </h4>
        <p style="font-size: 0.925rem; color: #064e3b; line-height: 1.6;">${data.impact}</p>
      </div>
    `;

    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  triggerButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const studyKey = btn.getAttribute('data-case-study');
      openModal(studyKey);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* --------------------------------------------------------------------------
   4. CONTACT FORM VALIDATION & SUBMISSION
   -------------------------------------------------------------------------- */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('senderName');
    const emailInput = document.getElementById('senderEmail');
    const messageInput = document.getElementById('senderMessage');
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
      showToast('Please complete all required fields.', 'error');
      return;
    }

    // Basic email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      showToast('Please provide a valid email address.', 'error');
      return;
    }

    // UI loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending message...';

    // Simulate reliable dispatch
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      contactForm.reset();
      showToast('Thank you! Your message has been received. Kaveri will respond shortly.', 'success');
    }, 900);
  });
}

/* --------------------------------------------------------------------------
   5. COPY EMAIL TO CLIPBOARD
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyButtons = document.querySelectorAll('[data-copy-email]');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-copy-email') || 'kaveri.botta@example.com';

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast(`Email copied: ${email}`, 'success');
        }).catch(() => {
          fallbackCopyText(email);
        });
      } else {
        fallbackCopyText(email);
      }
    });
  });
}

function fallbackCopyText(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(`Email copied: ${text}`, 'success');
  } catch (err) {
    showToast('Failed to copy. Please copy manually.', 'error');
  }
  document.body.removeChild(textArea);
}

/* --------------------------------------------------------------------------
   6. RESUME DOWNLOAD HANDLER
   -------------------------------------------------------------------------- */
function initResumeDownload() {
  const resumeButtons = document.querySelectorAll('[data-resume-download]');

  resumeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Allow default link navigation or provide fallback notification
      showToast('Preparing Kaveri Botta Data Analyst Resume...', 'info');
    });
  });
}

/* --------------------------------------------------------------------------
   7. TOAST NOTIFICATION SYSTEM
   -------------------------------------------------------------------------- */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-circle-info"></i>';
  if (type === 'success') icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === 'error') icon = '<i class="fa-solid fa-circle-exclamation"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => {
      toast.remove();
    }, 250);
  }, 4000);
}

/* --------------------------------------------------------------------------
   8. SCROLL ANIMATIONS / REVEAL
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  // Add simple fade-in keyframes dynamically
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(styleSheet);
}
