import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AddItem.css";

function AddItem() {
  const navigate = useNavigate();

  const [inventory, setInventory] = useState({
    itemId: "",
    itemName: "",
    itemCategory: "",
    itemQty: "",
    itemDetails: "",
    itemImage: null,
  });

  const onInputChange = (e) => {
    if (e.target.name === "itemImage") {
      setInventory({ ...inventory, itemImage: e.target.files[0] });
    } else {
      setInventory({ ...inventory, [e.target.name]: e.target.value });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!inventory.itemImage) {
      alert("Please select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("file", inventory.itemImage);

    let imageName = "";
    try {
      const response = await axios.post(
        "http://localhost:9090/inventory/itemImg",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      imageName = response.data;
    } catch (error) {
      console.error("Image upload failed:", error);
      alert("Image upload failed");
      return;
    }

    const updatedInventory = { ...inventory, itemImage: imageName };
    try {
      await axios.post("http://localhost:9090/inventory", updatedInventory);
      alert("Item added successfully!");
      navigate(`/`);
    } catch (error) {
      console.error("Inventory save failed:", error);
      alert("Failed to save inventory.");
    }
  };

  const generateItemId = () => {
    const prefix = "ID";
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `${prefix} - ${randomNum}`;
  }
  useEffect(() => {
    setInventory((prevInputs) => ({
      ...prevInputs,
      itemId: generateItemId(),
    }));
  }, []);

  return (
    <div className="addItemPage">
      <h2 className="addItemTitle">Add Inventory Item</h2>
      <form className="addItemForm" onSubmit={onSubmit} encType="multipart/form-data">
        <label className="addItemLabel">Item ID:</label>
        <input
          className="addItemInput"
          type="text"
          name="itemId"
          value={inventory.itemId}
          onChange={onInputChange}
          required
        />

        <label className="addItemLabel">Item Name:</label>
        <input
          className="addItemInput"
          type="text"
          name="itemName"
          value={inventory.itemName}
          onChange={onInputChange}
          required
        />

        <label className="addItemLabel">Item Category:</label>
        <select
          className="addItemSelect"
          name="itemCategory"
          value={inventory.itemCategory}
          onChange={onInputChange}
          required
        >
          <option value="">--Select--</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothes">Clothes</option>
          <option value="Books">Books</option>
          <option value="Furniture">Furniture</option>
        </select>

        <label className="addItemLabel">Item Quantity:</label>
        <input
          className="addItemInput"
          type="number"
          name="itemQty"
          value={inventory.itemQty}
          onChange={onInputChange}
          required
        />

        <label className="addItemLabel">Item Details:</label>
        <input
          className="addItemInput"
          type="text"
          name="itemDetails"
          value={inventory.itemDetails}
          onChange={onInputChange}
          required
        />

        <label className="addItemLabel">Item Image:</label>
        <input
          className="addItemFile"
          type="file"
          name="itemImage"
          accept="image/*"
          onChange={onInputChange}
          required
        />

        <button className="addItemButton" type="submit">
          Add Item
        </button>
      </form>
    </div>
  );
}

export default AddItem;
