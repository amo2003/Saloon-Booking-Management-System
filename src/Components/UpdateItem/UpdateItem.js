import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './UpdateItem.css';

function UpdateItem() {
  const { id } = useParams();
  const [fromData, setFromData] = useState({
    itemId: '',
    itemName: '',
    itemCategory: '',
    itemQty: '',
    itemDetails: '',
    itemImage: null,
  });

  useEffect(() => {
    const fetchItemData = async () => {
      try {
        const response = await axios.get(`http://localhost:9090/inventory/${id}`);
        const itemData = response.data;
        setFromData({
          itemId: itemData.itemId || '',
          itemName: itemData.itemName || '',
          itemCategory: itemData.itemCategory || '',
          itemQty: itemData.itemQty || '',
          itemDetails: itemData.itemDetails || '',
          itemImage: null,
        });
      } catch (err) {
        console.error('Error fetching data:', err);
      }
    };
    fetchItemData();
  }, [id]);

  const onInputChange = (e) => {
    const { name, value, files } = e.target;
    setFromData({
      ...fromData,
      [name]: name === 'itemImage' ? files[0] : value,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append(
      'itemDetails',
      JSON.stringify({
        itemId: fromData.itemId,
        itemName: fromData.itemName,
        itemCategory: fromData.itemCategory,
        itemQty: fromData.itemQty,
        itemDetails: fromData.itemDetails,
      })
    );

    if (fromData.itemImage) {
      data.append('file', fromData.itemImage);
    }
    try {
      await axios.put(`http://localhost:9090/inventory/${id}`, data);
      alert('Item updated successfully!');
      window.location.href = '/display-item';
    } catch (error) {
      console.error('Error updating item:', error);
      alert('Failed to update item.');
    }
  };

  return (
    <div className="updateItemPage">
      <h1 className="updateItemTitle">Update Item</h1>
      <form className="updateItemForm" onSubmit={onSubmit} encType="multipart/form-data">
        <label className="updateItemLabel">Item ID:</label>
        <input
          className="updateItemInput"
          type="text"
          name="itemId"
          value={fromData.itemId}
          onChange={onInputChange}
          required
        />

        <label className="updateItemLabel">Item Name:</label>
        <input
          className="updateItemInput"
          type="text"
          name="itemName"
          value={fromData.itemName}
          onChange={onInputChange}
          required
        />

        <label className="updateItemLabel">Item Category:</label>
        <select
          className="updateItemSelect"
          name="itemCategory"
          value={fromData.itemCategory}
          onChange={onInputChange}
          required
        >
          <option value="">--Select--</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothes">Clothes</option>
          <option value="Books">Books</option>
          <option value="Furniture">Furniture</option>
        </select>

        <label className="updateItemLabel">Item Quantity:</label>
        <input
          className="updateItemInput"
          type="number"
          name="itemQty"
          value={fromData.itemQty}
          onChange={onInputChange}
          required
        />

        <label className="updateItemLabel">Item Details:</label>
        <input
          className="updateItemInput"
          type="text"
          name="itemDetails"
          value={fromData.itemDetails}
          onChange={onInputChange}
          required
        />

        <label className="updateItemLabel">Item Image:</label>
        <input
          className="updateItemFile"
          type="file"
          name="itemImage"
          accept="image/*"
          onChange={onInputChange}
        />

        <button className="updateItemButton" type="submit">
          Update Item
        </button>
      </form>
    </div>
  );
}

export default UpdateItem;
