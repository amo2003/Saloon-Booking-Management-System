import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DisplayItem.css';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

function DisplayAllItems() {
  const [inventoryList, setInventoryList] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // ✅ search state
  const navigate = useNavigate();

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const result = await axios.get('http://localhost:9090/inventory');
      setInventoryList(result.data);
    } catch (error) {
      console.error("Error fetching inventory:", error);
    }
  };

  const UpdateNavigate = (id) => {
    window.location.href = `/updateitem/${id}`;
  };

  const deleteItem = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this item?");
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:9090/inventory/${id}`);
        loadInventory();
      } catch (error) {
        console.error("Error deleting item:", error);
      }
    }
  };

  // ✅ Generate PDF
  const generatePDF = (inventory) => {
    const doc = new jsPDF("portrait", "px", "a4");

    doc.text("Inventory Item Details", 20, 20);

    const tableData = inventory.map((item) => [
      item.itemId,
      item.itemName,
      item.itemCategory,
      item.itemQty,
      item.itemDetails,
    ]);

    autoTable(doc, {
      head: [["Item ID", "Item Name", "Item Category", "Item Quantity", "Item Details"]],
      body: tableData,
      startY: 30,
    });

    doc.save("inventory_items.pdf");
  };

  // Filtered list based on search term
  const filteredInventory = inventoryList.filter((item) =>
    item.itemName.toLowerCase().includes(searchTerm.toLowerCase()),

  );

  return (
    <div className="displayInventoryPage">
      <h1 className="displayInventoryTitle">All Inventory Items</h1>

      <input
        type="text"
        placeholder="Search by Item Name..."
        className="inventorySearchInput"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <button className="generatePdfButton" onClick={() => generatePDF(filteredInventory)}>
        Generate PDF
      </button>

      <div className="displayInventoryTableWrapper">
        <table className="displayInventoryTable">
          <thead>
            <tr>
              <th>Item ID</th>
              <th>Item Image</th>
              <th>Item Name</th>
              <th>Item Category</th>
              <th>Item Quantity</th>
              <th>Item Details</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.map((item) => (
              <tr key={item.id}>
                <td>{item.itemId}</td>
                <td>
                  <img
                    src={`http://localhost:9090/uploads/${item.itemImage}`}
                    alt={item.itemName}
                    className="inventoryItemImage"
                  />
                </td>
                <td>{item.itemName}</td>
                <td>{item.itemCategory}</td>
                <td>{item.itemQty}</td>
                <td>{item.itemDetails}</td>
                <td>
                  <button className="inventoryButton" onClick={() => navigate(`/inventory/${item.id}`)}>
                    View
                  </button>
                  <button className="inventoryButton updateBtn" onClick={() => UpdateNavigate(item.id)}>
                    Update
                  </button>
                  <button className="inventoryButton deleteBtn" onClick={() => deleteItem(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DisplayAllItems;
