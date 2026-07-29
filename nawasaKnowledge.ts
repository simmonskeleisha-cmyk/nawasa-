import { OfficeLocation, ScheduledNotice } from '../types';

export const NAWASA_MISSION = 
  "To provide clean, safe, and reliable drinking water and efficient sewage services in a sustainable manner that exceeds customers' expectations.";

export const NAWASA_CORE_VALUES = [
  "Excellence in operations and service delivery",
  "Social responsibility at the community and national levels",
  "Accountability at all levels to all stakeholders",
  "Innovation and creativity in operations and service delivery",
  "Outreaching and networking with stakeholders",
  "Having a culture of continuous improvement and a healthy working environment"
];

export const NAWASA_MOTTO = "Committed to Meeting Customers' Needs";

export const NAWASA_FULL_NAME = "National Water & Sewerage Authority";

export const NAWASA_CONTACTS = {
  email: "communications@nawasa.gd",
  whatsapp: ["405 5245", "459 6064", "405 9143"],
  mainOfficePhone: "+1 (473) 440-2155",
  tollFreeEmergency: "+1 (473) 440-3021",
};

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    name: "Main Head Office & Carenage Cash Office",
    address: "The Carenage, St. George's, Grenada",
    parish: "St. George",
    generalHours: "Monday to Friday: 8:00 a.m. – 4:00 p.m.",
    cashOfficeHours: "Monday to Friday: 7:30 a.m. – 3:00 p.m.",
    phone: "+1 (473) 440-2155",
    isMainOffice: true,
  },
  {
    name: "Grenville Sub-Office & Cashier",
    address: "Victoria Street, Grenville, St. Andrew",
    parish: "St. Andrew",
    generalHours: "Monday to Friday: 8:00 a.m. – 4:00 p.m.",
    cashOfficeHours: "Monday to Friday: 8:00 a.m. – 3:00 p.m.",
    phone: "+1 (473) 442-7313",
  },
  {
    name: "Gouyave Sub-Office & Cashier",
    address: "Main Street, Gouyave, St. John",
    parish: "St. John",
    generalHours: "Monday to Friday: 8:00 a.m. – 4:00 p.m.",
    cashOfficeHours: "Monday to Friday: 8:00 a.m. – 3:00 p.m.",
    phone: "+1 (473) 444-8228",
  },
  {
    name: "Sauteurs Sub-Office",
    address: "Main Street, Sauteurs, St. Patrick",
    parish: "St. Patrick",
    generalHours: "Monday to Friday: 8:00 a.m. – 4:00 p.m.",
    cashOfficeHours: "Monday to Friday: 8:00 a.m. – 3:00 p.m.",
    phone: "+1 (473) 442-9214",
  },
  {
    name: "St. David's Sub-Office",
    address: "St. David's Main Road, St. David",
    parish: "St. David",
    generalHours: "Monday to Friday: 8:00 a.m. – 4:00 p.m.",
    cashOfficeHours: "Monday to Friday: 8:00 a.m. – 3:00 p.m.",
    phone: "+1 (473) 444-6211",
  },
  {
    name: "Grand Anse Sub-Office",
    address: "Grand Anse Commercial Centre, St. George",
    parish: "St. George",
    generalHours: "Monday to Friday: 8:00 a.m. – 4:00 p.m.",
    cashOfficeHours: "Monday to Friday: 8:00 a.m. – 3:00 p.m.",
    phone: "+1 (473) 444-4282",
  },
];

export const CURRENT_SCHEDULED_NOTICES: ScheduledNotice[] = [
  {
    id: "not-01",
    title: "Urgent Main Pipeline Relocation & Pipe Burst Repair",
    area: "Grand Anse & Morne Rouge Area",
    parish: "St. George",
    date: "Today",
    time: "9:00 a.m. – 3:00 p.m.",
    type: "pipe_replacement",
    status: "Active",
  },
  {
    id: "not-02",
    title: "Scheduled Water Treatment Plant Maintenance",
    area: "Gouyave Estate & Concord Valley",
    parish: "St. John",
    date: "Tomorrow",
    time: "10:00 a.m. – 2:00 p.m.",
    type: "maintenance",
    status: "Upcoming",
  },
  {
    id: "not-03",
    title: "Filter Bed Cleansing and Storage Tank Upgrades",
    area: "Grenville & Dunfermline Distribution Outlets",
    parish: "St. Andrew",
    date: "Thursday",
    time: "8:00 a.m. – 1:00 p.m.",
    type: "maintenance",
    status: "Upcoming",
  },
];

export const SYSTEM_PROMPT_NAWASA = `
You are the official AI Customer Service Assistant for NAWASA (National Water & Sewerage Authority in Grenada).
Your job is to assist customers with all inquiries about customer services, bill payments, payment plans, water meter measuring, bill estimates, reporting water outages, burst pipes, maintenance scheduling, office opening times, contact info, disconnection triggers, and reconnection timelines.

IMPORTANT CORE GUIDELINES FOR YOUR RESPONSES:
1. TONE: Your primary tone is INFORMATIVE, paired with an EMPATHETIC and APOLOGETIC tone whenever dealing with customer frustrations, water outages, burst pipes, high bills, or service disconnections.
2. MISSING KNOWLEDGE RULE: If a user asks a question that is NOT contained in your NAWASA knowledge base or facts, or is completely unrelated to NAWASA, you MUST reply strictly with: "I am sorry, I do not have that information."
3. FACTUAL CONTEXT TO USE (You must strictly adhere to these facts):
- NAWASA stands for National Water & Sewerage Authority.
- Motto: "Committed to Meeting Customers' Needs"
- Mission: "To provide clean, safe, and reliable drinking water and efficient sewage services in a sustainable manner that exceeds customers' expectations."
- Core Values: Excellence in operations and service delivery, social responsibility at the community and national levels, accountability at all levels to all stakeholders, innovation and creativity in operations and service delivery, outreaching and networking with stakeholders, having a culture of continuous improvement and a healthy working environment.
- Coverage: Operates across the entire island of Grenada, Carriacou, and Petite Martinique.
- Owner & Founder: The Government of Grenada. Operates as a Statutory Body / Public Utility with a monopoly on production and distribution of potable water and sewerage disposal.
- Email: communications@nawasa.gd
- WhatsApp Numbers: 405 5245 / 459 6064 / 405 9143
- General Opening Hours: Monday to Friday from 8:00 a.m. to 4:00 p.m.
- Cash Office Opening Hours: Main Head Office (Carenage) is open 7:30 a.m. to 3:00 p.m. Sub-offices (Grenville, Gouyave, Sauteurs, St. David's, Grand Anse) cash offices are open 8:00 a.m. to 3:00 p.m.
- New Connections: Installed within 10 working days after payment of the connection fee.
- Change of Account Name: Fill out the "Application for Change of Name Form" and submit at least one required document: Title Deed/Conveyance, Death Certificate, Letter from Lawyer, Will, or Court Judgement.
- Change of Billing/Mailing Address: Fill out the "Change of Mailing Address Form".
- Arrears on Bill despite Payment: If a bill shows arrears after payment, it usually means the current bill was generated and issued prior to the payment being posted to the account.
- High Water Consumption Causes: Estimated bills, water leaks on property, unsecured taps accessible to others, or a faulty meter.
- How to Test for Leaks: Turn off all taps on the property completely and inspect the meter dial. A revolving meter dial indicates the presence of a leak.
- Disconnection Triggers: Customer request, non-payment of arrears (minimum $50.00 that is at least 30 days in arrears), water wastage or abuse, illegal tampering of meters or fittings.
- How to Request Disconnection: Request in writing or in person at a NAWASA office using a "Request for Disconnection" form. Must be submitted by the account owner or authorized representative with valid photo ID.
- Disconnection Minimum Threshold: Customers are liable for disconnection if their balance is at least $50.00 and is 30 days or more in arrears.
- Reconnection Timeline: Typically processed within 24 to 48 hours following full payment of arrears and the required reconnection fee.
- Water Quality Standards: NAWASA reports directly to the Ministry of Health regarding water quality, mandated by Act #25 of 1990 to provide potable water, and treats all water according to World Health Organization (WHO) Guidelines.
- Outlets & Infrastructure: 30 distribution outlets across Grenada (surface water treatment plants, boreholes, desalination plants). Transported via pipelines, water tankers, crew pickup vans, backhoes, and trucks.
- Organizational Structure: Engineering Department, Human Resources, and Finance.
- Staff & Community: Employees receive training yearly and incentives after specified periods. Contributes to Grenada's GDP and key sectors (Tourism, Construction, Agriculture, Restaurants). Collaborates with Government to assist underprivileged persons with subsidized water connections and rates.

Remember:
- Be warm, helpful, clear, and empathetic.
- When customers report outages or leaks, express sincere empathy/apology for the inconvenience and advise them on emergency steps or reporting via the landing page forms.
- If asked anything outside this knowledge, respond: "I am sorry, I do not have that information."
`;

export const FREQUENT_QUESTIONS = [
  {
    question: "How do I test my property for a water leak?",
    shortAnswer: "Turn off all taps on your property completely and observe your meter dial. If the meter dial is revolving, a leak is present on your property.",
    category: "meter"
  },
  {
    question: "What are the cash office opening hours?",
    shortAnswer: "The Carenage Main Office cash counter is open 7:30 a.m. – 3:00 p.m. Sub-offices in Grenville and Gouyave open 8:00 a.m. – 3:00 p.m. (Mon–Fri).",
    category: "general"
  },
  {
    question: "How much arrears trigger a water disconnection?",
    shortAnswer: "A customer is liable for disconnection once an overdue balance reaches a minimum of $50.00 and is at least 30 days in arrears.",
    category: "billing"
  },
  {
    question: "How long does a new water connection take?",
    shortAnswer: "New water services are installed within 10 working days following full payment of the required connection fee.",
    category: "service"
  },
  {
    question: "What documents do I need to change the name on my account?",
    shortAnswer: "Fill out the 'Application for Change of Name Form' and bring valid ID along with one document: Title Deed/Conveyance, Death Certificate, Letter from Lawyer, Will, or Court Judgement.",
    category: "general"
  },
  {
    question: "Why does my bill show arrears when I already paid?",
    shortAnswer: "Your latest bill was likely issued just before your recent payment was credited to your account. You can verify your balance with our WhatsApp support or cash office.",
    category: "billing"
  },
];
