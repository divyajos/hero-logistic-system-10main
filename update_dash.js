const fs = require('fs');
const filePath = 'src/components/dashboards/CompanyAdminDashboard.jsx';
let content = fs.readFileSync(filePath, 'utf8');
if(!content.includes('DriversListDashboard')) {
  content = content.replace("import KnowledgeBaseDashboard from './KnowledgeBaseDashboard';", "import KnowledgeBaseDashboard from './KnowledgeBaseDashboard';\nimport DriversListDashboard from './DriversListDashboard';");
  content = content.replace("return <DriversDashboardView />;", "return <DriversListDashboard />;");
  fs.writeFileSync(filePath, content);
  console.log('Successfully updated CompanyAdminDashboard.jsx');
} else {
  console.log('Already updated');
}
