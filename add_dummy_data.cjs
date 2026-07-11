const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'dashboards', 'CompanyAdminDashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const anchor = `  const initialCustomersData = [\n`;
const startIndex = content.indexOf(anchor);

if (startIndex !== -1) {
  const insertIndex = startIndex + anchor.length;
  
  const generateExtraData = () => {
    const companies = ['FreightCo', 'Speedy Logistics', 'Apex Transport', 'BlueWave Lines', 'Continental Movers', 'Dynamic Hauling', 'EcoTransit', 'FastTrack Carriers', 'GreenLine Supply', 'Horizon Freight', 'InterCity Express', 'JetStream Logistics', 'Keystone Transport', 'Liberty Haulage', 'Metro Transit', 'NextGen Logistics', 'Omega Freight', 'Prime Carriers', 'Quest Logistics', 'Rapid Transit Co', 'StarLine Freight', 'TopGear Logistics', 'Universal Hauling', 'Vanguard Transport', 'WestCoast Express', 'Xpress Logistics', 'Yellow Cab Freight', 'Zenith Logistics', 'Aero Freight', 'Alpha Carriers'];
    
    const types = ['Corporate', 'Business'];
    const typeColors = { 'Corporate': 'indigo', 'Business': 'blue' };
    const managers = ['Sarah Mitchell', 'David Wilson', 'Mike Thompson'];
    const statuses = ['Active', 'Active', 'Active', 'Active', 'Inactive', 'Suspended'];
    const statusColors = { 'Active': 'emerald', 'Inactive': 'rose', 'Suspended': 'amber' };
    const termsArr = ['7 Days EOM', '14 Days EOM', '30 Days EOM'];
    
    const allModules = ['Car Carrying', 'General Freight', 'Dangerous Goods', 'Warehousing'];
    
    let extra = '';
    
    for (let i = 0; i < 30; i++) {
      const name = companies[i];
      const abn = Math.floor(10 + Math.random() * 90) + ' ' + Math.floor(100 + Math.random() * 900) + ' ' + Math.floor(100 + Math.random() * 900) + ' ' + Math.floor(100 + Math.random() * 900);
      const type = types[Math.floor(Math.random() * types.length)];
      const typeColor = typeColors[type];
      
      const firstName = ['John', 'Jane', 'Alex', 'Chris', 'Pat', 'Sam', 'Taylor', 'Jordan', 'Casey', 'Morgan'][Math.floor(Math.random() * 10)];
      const lastName = ['Smith', 'Doe', 'Brown', 'Davis', 'Wilson', 'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson'][Math.floor(Math.random() * 10)];
      const contactName = firstName + ' ' + lastName;
      const email = firstName.toLowerCase() + '.' + lastName.toLowerCase() + '@example.com';
      const phone = '04' + Math.floor(10 + Math.random() * 90) + ' ' + Math.floor(100 + Math.random() * 900) + ' ' + Math.floor(100 + Math.random() * 900);
      
      const numModules = 1 + Math.floor(Math.random() * 3);
      const selModules = [];
      for (let m = 0; m < numModules; m++) {
        selModules.push(allModules[Math.floor(Math.random() * allModules.length)]);
      }
      const uniqueModules = [...new Set(selModules)];
      const moduleListStr = JSON.stringify(uniqueModules);
      
      let modulesJsx = '[';
      if (uniqueModules.includes('Car Carrying')) modulesJsx += '<Car size={14} />, ';
      if (uniqueModules.includes('General Freight')) modulesJsx += '<Truck size={14} />, ';
      if (uniqueModules.includes('Dangerous Goods')) modulesJsx += '<AlertTriangle size={14} />, ';
      if (uniqueModules.includes('Warehousing')) modulesJsx += '<Box size={14} />, ';
      modulesJsx += ']';
      
      const terms = termsArr[Math.floor(Math.random() * termsArr.length)];
      const manager = managers[Math.floor(Math.random() * managers.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const statusColor = statusColors[status];
      
      const loads = Math.floor(Math.random() * 100);
      const rev = '$' + (Math.floor(Math.random() * 900) + 100) + ',' + Math.floor(100 + Math.random() * 900);
      
      extra += "    { id: " + (i + 10) + ", name: '" + name + "', abn: '" + abn + "', type: '" + type + "', typeColor: '" + typeColor + "', contactName: '" + contactName + "', email: '" + email + "', phone: '" + phone + "', modules: " + modulesJsx + ", moduleList: " + moduleListStr + ", moduleExtra: '', terms: '" + terms + "', manager: '" + manager + "', status: '" + status + "', statusColor: '" + statusColor + "', loads: '" + loads + "', rev: '" + rev + "', icon: '" + name.substring(0, 2).toUpperCase() + "' },\n";
    }
    return extra;
  };

  const newContent = content.substring(0, insertIndex) + generateExtraData() + content.substring(insertIndex);
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log('Successfully injected extra dummy data');
} else {
  console.error('Could not find initialCustomersData array');
}
