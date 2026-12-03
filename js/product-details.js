const productCatalog = {
  "ceramic-wall-tiles": {
    title: "Ceramic Wall Tiles", subtitle: "Wall tile collections for a range of interior applications.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90", panel: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description: "IB International Co. helps international buyers explore ceramic wall tiles sourcing options from manufacturers and suppliers in India. Share your preferred application, size, thickness, finish, design, quantity and destination market. Specific product details and availability are confirmed against current supplier catalogues before an order is placed.",
    specs: [["Category", "Ceramic Wall Tiles"], ["Sourcing", "Options from manufacturers and suppliers in India"], ["Sizes", "To be confirmed from current supplier catalogue"], ["Thickness", "To be confirmed for selected collection"], ["Finish and design", "Options subject to selected collection"], ["Packing", "Export packing details discussed per order"], ["Availability", "Confirmed at enquiry and order stage"]]
  },
  "ceramic-floor-tiles": {
    title: "Ceramic Floor Tiles", subtitle: "Floor tile options for residential and commercial spaces.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=90", panel: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    description: "IB International Co. helps international buyers explore ceramic floor tiles sourcing options from manufacturers and suppliers in India. Share your preferred application, size, thickness, finish, design, quantity and destination market. Specific product details and availability are confirmed against current supplier catalogues before an order is placed.",
    specs: [["Category", "Ceramic Floor Tiles"], ["Sourcing", "Options from manufacturers and suppliers in India"], ["Sizes", "To be confirmed from current supplier catalogue"], ["Thickness", "To be confirmed for selected collection"], ["Finish and design", "Options subject to selected collection"], ["Packing", "Export packing details discussed per order"], ["Availability", "Confirmed at enquiry and order stage"]]
  },
  "porcelain-tiles": {
    title: "Porcelain Tiles", subtitle: "Porcelain tile ranges sourced according to buyer and project requirements.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90", panel: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    description: "IB International Co. helps international buyers explore porcelain tiles sourcing options from manufacturers and suppliers in India. Share your preferred application, size, thickness, finish, design, quantity and destination market. Specific product details and availability are confirmed against current supplier catalogues before an order is placed.",
    specs: [["Category", "Porcelain Tiles"], ["Sourcing", "Options from manufacturers and suppliers in India"], ["Sizes", "To be confirmed from current supplier catalogue"], ["Thickness", "To be confirmed for selected collection"], ["Finish and design", "Options subject to selected collection"], ["Packing", "Export packing details discussed per order"], ["Availability", "Confirmed at enquiry and order stage"]]
  },
  "vitrified-tiles": {
    title: "Vitrified Tiles", subtitle: "Vitrified tile collections with options to review by design, finish and size.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90", panel: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description: "IB International Co. helps international buyers explore vitrified tiles sourcing options from manufacturers and suppliers in India. Share your preferred application, size, thickness, finish, design, quantity and destination market. Specific product details and availability are confirmed against current supplier catalogues before an order is placed.",
    specs: [["Category", "Vitrified Tiles"], ["Sourcing", "Options from manufacturers and suppliers in India"], ["Sizes", "To be confirmed from current supplier catalogue"], ["Thickness", "To be confirmed for selected collection"], ["Finish and design", "Options subject to selected collection"], ["Packing", "Export packing details discussed per order"], ["Availability", "Confirmed at enquiry and order stage"]]
  },
  "double-charge-tiles": {
    title: "Double Charge Tiles", subtitle: "Double charge tile sourcing options for buyers to review against current supplier catalogues.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=90", panel: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    description: "IB International Co. helps international buyers explore double charge tiles sourcing options from manufacturers and suppliers in India. Share your preferred application, size, thickness, finish, design, quantity and destination market. Specific product details and availability are confirmed against current supplier catalogues before an order is placed.",
    specs: [["Category", "Double Charge Tiles"], ["Sourcing", "Options from manufacturers and suppliers in India"], ["Sizes", "To be confirmed from current supplier catalogue"], ["Thickness", "To be confirmed for selected collection"], ["Finish and design", "Options subject to selected collection"], ["Packing", "Export packing details discussed per order"], ["Availability", "Confirmed at enquiry and order stage"]]
  },
  "slab-tiles": {
    title: "Slab Tiles", subtitle: "Large-format slab options sourced according to project and buyer requirements.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2000&q=90", panel: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    description: "IB International Co. helps international buyers explore slab tiles sourcing options from manufacturers and suppliers in India. Share your preferred application, size, thickness, finish, design, quantity and destination market. Specific product details and availability are confirmed against current supplier catalogues before an order is placed.",
    specs: [["Category", "Slab Tiles"], ["Sourcing", "Options from manufacturers and suppliers in India"], ["Sizes", "To be confirmed from current supplier catalogue"], ["Thickness", "To be confirmed for selected collection"], ["Finish and design", "Options subject to selected collection"], ["Packing", "Export packing details discussed per order"], ["Availability", "Confirmed at enquiry and order stage"]]
  },
};
const key = document.body.dataset.product;
const product = productCatalog[key];
if (product) {
  document.title = `${product.title} | IB International Co.`;
  document.getElementById("detailTitle").textContent = product.title;
  document.getElementById("detailSubtitle").textContent = product.subtitle;
  document.getElementById("breadcrumbProduct").textContent = product.title.toUpperCase();
  document.getElementById("detailDescription").textContent = product.description;
  document.getElementById("processProduct").textContent = product.title.toLowerCase() + ".";
  document.getElementById("detailHeroImage").style.backgroundImage = `url("${product.image}")`;
  document.getElementById("detailImagePanel").style.backgroundImage = `linear-gradient(180deg, transparent 45%, rgba(8,25,23,.55)), url("${product.panel}")`;
  const message = `Hello IB International Co., I am interested in ${product.title}. Please share available designs, sizes, finishes, specifications, packing options and quotation details.`;
  const wa = `https://wa.me/917096941482?text=${encodeURIComponent(message)}`;
  document.getElementById("detailWhatsApp").href = wa;
  document.getElementById("bottomWhatsApp").href = wa;
  document.getElementById("specGrid").innerHTML = product.specs.map(([label,value]) => `<div class="spec-card"><span>${label}</span><strong>${value}</strong></div>`).join("");
}
