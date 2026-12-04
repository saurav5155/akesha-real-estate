// ======================================
// AKESHA REAL ESTATE - JAVASCRIPT
// ======================================


// DATABASE DEMO STORAGE
const KEY = 'akesha_demo_properties_v1';


// HTML ELEMENT SHORTCUT
const $ = id => document.getElementById(id);


// INITIAL SAMPLE PROPERTIES
const demoData = [

{
  id: 1,
  title: 'Premium Residential Plot',
  category: 'Residential Plot',
  price: '₹25,00,000',
  location: 'Patna, Bihar',
  area: '1200 Sq.Ft.',
  description: 'Premium residential plot in Patna.',
  whatsapp: '',
  published: true,
  image: '',
  plan: ''
},

{
  id: 2,
  title: 'Commercial Space Opportunity',
  category: 'Commercial Building',
  price: 'Price on Request',
  location: 'Patna, Bihar',
  area: 'As per Requirement',
  description: 'Commercial property opportunity.',
  whatsapp: '',
  published: true,
  image: '',
  plan: ''
},

{
  id: 3,
  title: 'Open Land Parcel',
  category: 'Land / Other',
  price: 'Negotiable',
  location: 'Patna, Bihar',
  area: 'Details on Request',
  description: 'Land investment opportunity.',
  whatsapp: '',
  published: false,
  image: '',
  plan: ''
}

];


// LOAD SAVED DEMO DATA
let properties = JSON.parse(localStorage.getItem(KEY) || 'null') || demoData;


// ADMIN LOGIN STATUS
let loggedIn = false;


// SAVE PROPERTY DATA
function persist() {

  localStorage.setItem(
    KEY,
    JSON.stringify(properties)
  );

  renderAll();

}


// ESCAPE TEXT FOR HTML
function esc(value) {

  return String(value || '').replace(
    /[&<>"']/g,
    char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char])
  );

}


// WHATSAPP LINK GENERATOR
function wa(number, message) {

  let phone = (
    number || '919555104018'
  ).replace(/\D/g, '');

  return 'https://wa.me/' +
    phone +
    '?text=' +
    encodeURIComponent(message);

}


// ======================================
// PUBLIC PROPERTY LISTING
// ======================================

function renderPublic() {

  const filter = $('filter').value;

  const list = properties.filter(property => {

    return property.published &&
      (!filter || property.category === filter);

  });


  $('propertyGrid').innerHTML = list.map(property => {

    return `

      <article class="property">

        ${
          property.image
          ?
          `<img src="${property.image}"
                alt="${esc(property.title)}">`
          :
          `<div class="placeholder">
              AKESHA REAL ESTATE
           </div>`
        }

        <div class="pbody">

          <span class="tag">
            ${esc(property.category)}
          </span>

          <h3>
            ${esc(property.title)}
          </h3>

          <div class="meta">
            ${esc(property.location)}
            •
            ${esc(property.area)}
          </div>

          <div class="price">
            ${esc(property.price || 'Price on Request')}
          </div>

          <div class="pactions">

            <button
              onclick="showDetails(${property.id})">
              View Details
            </button>

            <a
              class="btn outline"
              href="${wa(
                property.whatsapp,
                'I am interested in ' + property.title
              )}"
              target="_blank"
              rel="noopener">

              WhatsApp Enquiry

            </a>

          </div>

        </div>

      </article>

    `;

  }).join('');


  $('noProperties').classList.toggle(
    'hidden',
    list.length > 0
  );

}


// ======================================
// ADMIN DASHBOARD
// ======================================

function renderAdmin() {

  if (!loggedIn) return;


  let published = properties.filter(
    p => p.published
  ).length;


  $('totalCount').textContent =
    properties.length;

  $('publishedCount').textContent =
    published;

  $('draftCount').textContent =
    properties.length - published;


  $('adminPropertyList').innerHTML =

    properties.map(property => {

      return `

        <div class="adminrow">

          <div>

            <b>
              ${esc(property.title)}
            </b>

            <small>
              ${esc(property.category)}
              •
              ${property.published ? 'Published' : 'Draft'}
            </small>

          </div>

          <div style="
            display:flex;
            gap:6px;
            flex-wrap:wrap;
          ">

            <button
              class="outline"
              onclick="editProperty(${property.id})">

              Edit

            </button>

            <button
              class="danger"
              onclick="deleteProperty(${property.id})">

              Delete

            </button>

          </div>

        </div>

      `;

    }).join('') ||

    '<p class="muted">No properties available.</p>';

}


// RENDER BOTH PUBLIC AND ADMIN AREAS
function renderAll() {

  renderPublic();

  renderAdmin();

}


// ======================================
// ADMIN LOGIN DEMO
// ======================================

$('loginBtn').onclick = function() {

  const username = $('adminUser').value;

  const password = $('adminPass').value;


  if (
    username === 'admin' &&
    password === 'akesha123'
  ) {

    loggedIn = true;

    $('loginPanel').classList.add('hidden');

    $('dashboard').classList.remove('hidden');

    renderAdmin();

    alert('Admin Login Successful!');

  }

  else {

    alert('Invalid Username or Password!');

  }

};


// ======================================
// ADMIN LOGOUT
// ======================================

$('logoutBtn').onclick = function() {

  loggedIn = false;

  $('dashboard').classList.add('hidden');

  $('loginPanel').classList.remove('hidden');

  $('adminPass').value = '';

};


// ======================================
// IMAGE PREVIEW READER
// ======================================

function readFile(input) {

  return new Promise(resolve => {

    const file = input.files[0];

    if (!file) {

      resolve('');

      return;

    }

    const reader = new FileReader();

    reader.onload = function() {

      resolve(reader.result);

    };

    reader.readAsDataURL(file);

  });

}


// ======================================
// ADD / UPDATE PROPERTY
// ======================================

$('propertyForm').onsubmit = async function(event) {

  event.preventDefault();


  const id = Number($('editId').value) ||
    Date.now();


  const oldProperty = properties.find(
    p => p.id === id
  ) || {};


  const image =
    await readFile($('pImage')) ||
    oldProperty.image ||
    '';


  const plan =
    await readFile($('pPlan')) ||
    oldProperty.plan ||
    '';


  const property = {

    id: id,

    title: $('pTitle').value.trim(),

    category: $('pCategory').value,

    price: $('pPrice').value.trim(),

    location: $('pLocation').value.trim(),

    area: $('pArea').value.trim(),

    description: $('pDescription').value.trim(),

    whatsapp: $('pWhatsApp').value.trim(),

    published: $('pPublished').checked,

    image: image,

    plan: plan

  };


  const index = properties.findIndex(
    p => p.id === id
  );


  if (index >= 0) {

    properties[index] = property;

  }

  else {

    properties.unshift(property);

  }


  persist();

  resetForm();

  alert('Property Saved Successfully!');

};


// ======================================
// EDIT PROPERTY
// ======================================

function editProperty(id) {

  const property = properties.find(
    p => p.id === id
  );

  if (!property) return;


  $('editId').value = property.id;

  $('pTitle').value = property.title;

  $('pCategory').value = property.category;

  $('pPrice').value = property.price;

  $('pLocation').value = property.location;

  $('pArea').value = property.area;

  $('pDescription').value = property.description;

  $('pWhatsApp').value = property.whatsapp;

  $('pPublished').checked = property.published;


  $('formTitle').textContent =
    'Edit Property';

  $('saveBtn').textContent =
    'Update Property';

  $('cancelEdit').classList.remove('hidden');


  $('propertyForm').scrollIntoView({
    behavior: 'smooth'
  });

}


// ======================================
// DELETE PROPERTY
// ======================================

function deleteProperty(id) {

  if (
    confirm('क्या आप यह Property Delete करना चाहते हैं?')
  ) {

    properties = properties.filter(
      p => p.id !== id
    );

    persist();

  }

}


// ======================================
// RESET PROPERTY FORM
// ======================================

function resetForm() {

  $('propertyForm').reset();

  $('editId').value = '';

  $('formTitle').textContent =
    'Add New Property';

  $('saveBtn').textContent =
    'Save Property';

  $('cancelEdit').classList.add('hidden');

}


// CANCEL EDIT
$('cancelEdit').onclick = resetForm;


// ======================================
// PROPERTY CATEGORY FILTER
// ======================================

$('filter').addEventListener(
  'change',
  renderPublic
);


// ======================================
// PROPERTY DETAIL POPUP
// ======================================

function showDetails(id) {

  const property = properties.find(
    p => p.id === id
  );

  if (!property) return;


  $('detailTitle').textContent =
    property.title;


  $('detailContent').innerHTML = `

    ${
      property.image
      ?
      `<img src="${property.image}" alt="">`
      :
      ''
    }

    <p>
      <span class="tag">
        ${esc(property.category)}
      </span>
    </p>

    <p>
      <b>Price:</b>
      ${esc(property.price)}
    </p>

    <p>
      <b>Location:</b>
      ${esc(property.location)}
    </p>

    <p>
      <b>Area:</b>
      ${esc(property.area)}
    </p>

    <p>
      ${esc(property.description)}
    </p>

    ${
      property.plan
      ?
      `
        <h3>Plot Layout / Site Plan</h3>

        <img src="${property.plan}"
             alt="Property Site Plan">
      `
      :
      ''
    }

    <p>

      <a
        class="btn"
        href="${wa(
          property.whatsapp,
          'I am interested in ' + property.title
        )}"
        target="_blank"
        rel="noopener">

        Enquire on WhatsApp

      </a>

    </p>

  `;


  $('detailModal').classList.remove('hidden');

}


// CLOSE PROPERTY DETAIL
$('closeModal').onclick = function() {

  $('detailModal').classList.add('hidden');

};


$('detailModal').addEventListener(
  'click',
  function(event) {

    if (event.target === $('detailModal')) {

      $('detailModal').classList.add('hidden');

    }

  }
);


// ======================================
// WEBSITE ENQUIRY FORM
// ======================================

$('enquiryForm').onsubmit = function(event) {

  event.preventDefault();


  const data = new FormData(this);


  const message =

    'Akesha Real Estate Website Enquiry\n' +

    'Name: ' + data.get('name') + '\n' +

    'Phone: ' + data.get('phone') + '\n' +

    'Email: ' + data.get('email') + '\n' +

    'Message: ' + data.get('message');


  window.open(
    wa('919555104018', message),
    '_blank'
  );

};


// ======================================
// FOOTER YEAR
// ======================================

$('year').textContent =
  new Date().getFullYear();


// ======================================
// INITIAL WEBSITE LOAD
// ======================================

renderAll();


// END OF JAVASCRIPT
