let vehicles = [];

// Load vehicles from localStorage
if(localStorage.getItem('vehicles')) {
  vehicles = JSON.parse(localStorage.getItem('vehicles'));
}

function showDashboard() {
  document.getElementById('landing').classList.add('hidden');
  document.getElementById('dashboard').classList.remove('hidden');
  renderTable();
  updateCards();
}

function showLanding() {
  document.getElementById('dashboard').classList.add('hidden');
  document.getElementById('landing').classList.remove('hidden');
}

function addVehicle() {
  const name = document.getElementById('vehicleName').value;
  const reg = document.getElementById('regNumber').value;
  const expiry = document.getElementById('expiryDate').value;
  const cost = parseFloat(document.getElementById('cost').value);

  if(!name || !reg || !expiry || isNaN(cost)) {
    alert('Please fill all fields');
    return;
  }

  const today = new Date();
  const expDate = new Date(expiry);
  let status = 'Active';
  if(expDate < today) status = 'Overdue';
  else if((expDate - today)/(1000*60*60*24) <= 30) status = 'Due Soon';

  vehicles.push({name, reg, expiry, cost, status});
  localStorage.setItem('vehicles', JSON.stringify(vehicles));

  renderTable();
  updateCards();

  document.getElementById('vehicleName').value='';
  document.getElementById('regNumber').value='';
  document.getElementById('expiryDate').value='';
  document.getElementById('cost').value='';
}

function renderTable() {
  const tbody = document.querySelector('#vehicleTable tbody');
  tbody.innerHTML = '';
  vehicles.forEach((v, i) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${i+1}</td>
      <td>${v.name}</td>
      <td>${v.reg}</td>
      <td>${v.expiry}</td>
      <td><span class="badge ${v.status==='Active'?'active':v.status==='Due Soon'?'due':'overdue'}">${v.status}</span></td>
      <td>R${v.cost.toFixed(2)}</td>
    `;
    tbody.appendChild(row);
  });
}

function updateCards() {
  document.getElementById('totalVehicles').innerText = vehicles.length;
  document.getElementById('dueSoon').innerText = vehicles.filter(v=>v.status==='Due Soon').length;
  document.getElementById('overdue').innerText = vehicles.filter(v=>v.status==='Overdue').length;
  const totalCost = vehicles.reduce((sum,v)=>sum+v.cost,0);
  document.getElementById('monthlyCost').innerText = `R${totalCost.toFixed(2)}`;
}

// Report via email using mailto
function sendReport() {
  const dueVehicles = vehicles.filter(v => v.status === 'Due Soon' || v.status === 'Overdue');
  if(dueVehicles.length === 0) {
    alert("No vehicles due within 30 days or overdue.");
    return;
  }

  let message = "Vehicles due within 30 days or overdue:\n\n";
  dueVehicles.forEach(v => { message += `${v.name} (${v.reg}) - ${v.expiry} [${v.status}]\n`; });

  // Replace with your email or client email
  const email = "youremail@example.com"; // <-- change this
  const subject = encodeURIComponent("FleetFlow Expiry Report");
  const body = encodeURIComponent(message);
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}


