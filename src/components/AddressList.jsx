const AddressList = ({ addresses, onEdit, onDelete }) => {
  if (addresses.length === 0) {
    return (
      <div className="text-center py-4 text-gray-500">
        No addresses found. Add an address to get started.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {addresses.map((address) => (
        <div key={address._id} className="bg-gray-50 p-4 rounded border">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-semibold">Address</h4>
            <div className="space-x-2">
              <button
                onClick={() => onEdit(address)}
                className="text-green-600 hover:text-green-900 text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(address._id)}
                className="text-red-600 hover:text-red-900 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
          <p>{address.address_details}</p>
          <p>
            {address.city}, {address.state} - {address.pin_code}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AddressList;