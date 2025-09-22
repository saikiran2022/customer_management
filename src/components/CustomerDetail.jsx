import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { customersAPI, addressesAPI } from '../services/api';
import AddressForm from './AddressForm';
import AddressList from './AddressList';

const CustomerDetail = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  useEffect(() => {
    fetchCustomer();
    fetchAddresses();
  }, [id]);

  const fetchCustomer = async () => {
    try {
      const response = await customersAPI.get(id);
      setCustomer(response.data);
    } catch (err) {
      setError('Failed to fetch customer');
      console.error(err);
    }
  };

  const fetchAddresses = async () => {
    try {
      const response = await customersAPI.getAddresses(id);
      setAddresses(response.data);
    } catch (err) {
      setError('Failed to fetch addresses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    if (!window.confirm('Are you sure you want to delete this address?')) {
      return;
    }

    try {
      await addressesAPI.delete(addressId);
      fetchAddresses();
    } catch (err) {
      setError('Failed to delete address');
      console.error(err);
    }
  };

  const handleEditAddress = (address) => {
    setEditingAddress(address);
    setShowAddressForm(true);
  };

  const handleAddressSubmit = () => {
    setShowAddressForm(false);
    setEditingAddress(null);
    fetchAddresses();
  };

  const handleCancel = () => {
    setShowAddressForm(false);
    setEditingAddress(null);
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (!customer) {
    return <div className="text-center">Customer not found</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          {customer.first_name} {customer.last_name}
        </h1>
        <Link
          to={`/customers/${id}/edit`}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Edit Customer
        </Link>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="bg-white shadow-md rounded p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Customer Details</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">First Name:</label>
            <p>{customer.first_name}</p>
          </div>
          <div>
            <label className="font-semibold">Last Name:</label>
            <p>{customer.last_name}</p>
          </div>
          <div>
            <label className="font-semibold">Phone Number:</label>
            <p>{customer.phone_number}</p>
          </div>
          <div>
            <label className="font-semibold">Address Count:</label>
            <p>{addresses.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-md rounded p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Addresses</h2>
          {!showAddressForm && (
            <button
              onClick={() => setShowAddressForm(true)}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Add Address
            </button>
          )}
        </div>

        {showAddressForm && (
          <AddressForm
            customerId={id}
            address={editingAddress}
            onSubmit={handleAddressSubmit}
            onCancel={handleCancel}
          />
        )}

        <AddressList
          addresses={addresses}
          onEdit={handleEditAddress}
          onDelete={handleDeleteAddress}
        />
      </div>
    </div>
  );
};

export default CustomerDetail;