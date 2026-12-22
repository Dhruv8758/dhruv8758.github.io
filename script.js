const projects = [
 ['Integrations','Google Drive for Odoo','Browse Drive folders and manage files from Odoo Documents.','OAuth connects a user account. The integration maps folders to their parents, shows thumbnails and handles uploads and deletions across both systems.','Python · Google Drive API · OAuth 2.0'],
 ['ERP','Aaradhya Fabric ERP','Bring field visits, textile sales and customer ledgers into one workspace.','Sales staff use OWL dashboards and sales sheets to check inventory and review customer balances in the Khata ledger. Access rules separate staff responsibilities.','Odoo ORM · OWL · PostgreSQL','fabric_erp'],
 ['AI','CRM Copilot','Prototype for scoring leads and drafting sales follow-ups in Odoo 19.','The assistant uses CRM records to draft email and WhatsApp messages. The next-action design gives a salesperson a chance to approve a proposed activity before it enters the pipeline.','Python · Odoo 19 · CRM'],
 ['ERP','Supply chain & inventory','Track products from purchase receipts through sales and deliveries.','Shared product records keep purchasing and sales aligned. Partial deliveries leave a backorder, while stock moves trace quantities by location and lot.','Python · Inventory · Purchasing'],
 ['ERP','HR & payroll','Manage employee records, leave requests and payroll approvals.','HR teams can apply attendance policies and review requests alongside employee records and reports.','Odoo HR · Python · QWeb'],
 ['Automation','Attendance & breaks','Calculate working hours and route missed punches for review.','Break intervals are deducted from worked time. Employees can submit a correction, managers can approve or reject it, and scheduled jobs close forgotten checkouts.','Python · OWL · Scheduled actions'],
 ['ERP','Cash flow management','Review income and expenses by business partner.','Statement imports feed a transaction history so users can trace individual entries behind partner totals and cash flow reports.','Python · Odoo · Reporting'],
 ['ERP','Garage management','Follow a vehicle from service booking to final invoice.','Job cards tie repair tasks and spare parts to the vehicle. Customers can review requests in the portal, and staff can look up past service records.','Odoo · Portal · Invoicing'],
 ['Automation','Project SOPs','Turn standard operating procedures into repeatable project tasks.','A template creates stages and tasks. An update wizard adds missing steps without duplicating tasks already assigned to the team.','Python · Odoo Project · XML'],
 ['ERP','Tender management','Track bids, deposits and refunds through the tender lifecycle.','The workflow records tender fees, guarantees and bid amounts. Award and refund actions connect the tender to the corresponding purchase or sales order.','Odoo · Purchase · Sales'],
 ['Automation','Event registration','Issue registration numbers and send confirmation emails.','A yearly sequence gives each booking a reference. Staff can confirm or cancel entries and use templates for attendee communication.','Python · Email templates · XML'],
 ['ERP','Courier pricing','Calculate delivery charges from shipment details.','Pricing rules take distance, package weight and dimensions into account so staff can quote a delivery consistently.','Python · Odoo'],
 ['Integrations','QuickBooks connector','Integration in development for connecting Odoo to QuickBooks.','The design covers authorization, the redirect back to Odoo and token renewal. Accounting data synchronization is a planned step.','OAuth 2.0 · Python · REST'],
 ['AI','Terminal AI assistant','Explore ERP testing through natural-language terminal commands.','This prototype pairs Gemini with Playwright to translate testing requests into browser actions for repetitive ERP checks.','Python · Gemini · Playwright'],
 ['Automation','Telegram welcome bot','Welcome new members when they join a Telegram group.','A Python bot handles member arrivals. The repository includes separate startup and test scripts.','Python · Telegram','telegram-welcome-bot'],
 ['Web','Scrape Genie','A second-hand marketplace for buyers and sellers.','The project explores how people can list used goods for resale and find affordable items to reuse.','React · TypeScript · Vite','thrift-harmony-trade']
];
const paths={
 Integrations:'M9 15l6-6M7 9l-3 3a5 5 0 0 0 7 7l3-3M17 15l3-3a5 5 0 0 0-7-7l-3 3',
 ERP:'M12 2L2 7l10 5 10-5zM2 7v10l10 5 10-5V7M12 12v10M7 5l10 5',
 AI:'M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2v6m-3-3h6',
 Automation:'M14 2L4 14h7l-1 8 10-13h-7z',
 Web:'M2 4h20v16H2zM2 9h20M6 6.5h1'
};
const modal=document.querySelector('dialog');
const cards=document.querySelector('#cards');
const filters=document.querySelector('#filters');
function detail([type,name,summary,description,stack,repo]){
 modal.querySelector('small').textContent=type;
 modal.querySelector('h2').textContent=name;
 modal.querySelector('p').textContent=description;
 modal.querySelector('div').textContent=stack;
 const link=modal.querySelector('a');
 link.hidden=!repo;
 if(repo)link.href='https://github.com/Dhruv8758/'+repo;
 modal.showModal();
}
for(const category of ['All',...Object.keys(paths)]){
 const button=document.createElement('button');
 button.textContent=category==='All'?'All ('+projects.length+')':category;
 filters.append(button);
 button.onclick=()=>{
  for(const item of filters.children)item.setAttribute('aria-pressed',item===button);
  cards.replaceChildren();
  for(const project of projects){
   const [type,name,summary]=project;
   if(category!=='All'&&category!==type)continue;
   const card=document.createElement('article');
   card.innerHTML=`<b aria-hidden="true">↗︎</b><div class="icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[type]}"/></svg></div><small>${type}</small><h3><button aria-haspopup="dialog">${name}</button></h3><p>${summary}</p>`;
   card.querySelector('button').onclick=()=>detail(project);
   cards.append(card);
  }
 };
}
filters.firstChild.click();
