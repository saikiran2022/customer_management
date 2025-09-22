import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { addressesAPI } from '../services/api';

const schema = yup.object().shape({
  address_details: yup.string().required('Address details are required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  pin_code: yup.string().required('PIN code is required'),
});

const AddressForm = ({ customerId, address, onSubmit, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isEdit = Boolean(address);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (isEdit) {
      setValue('address_details', address.address_details);
      setValue('city', address.city);
      setValue('state', address.state);
      setValue('pin_code', address.pin_code);
    } else {
      reset();
    }
  }, [address, isEdit, setValue, reset]);

  const onFormSubmit = async (data) => {
    try {
      setLoading(true);
      if (isEdit) {
        await addressesAPI.update(address._id, data);
      } else {
        await addressesAPI.create({ ...data, customer_id: customerId });
      }
      onSubmit();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save address');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 p-4 rounded mb-4">
      <h3 className="text-lg font-semibold mb-2">
        {isEdit ? 'Edit Address' : 'Add New Address'}
      </h3>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="address_details">
            Address Details
          </label>
          <textarea
            {...register('address_details')}
            className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
              errors.address_details ? 'border-red-500' : ''
            }`}
            id="address_details"
            rows="3"
            placeholder="Street address, building, etc."
          />
          {errors.address_details && (
            <p className="text-red-500 text-xs italic">{errors.address_details.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="city">
              City
            </label>
            <input
              {...register('city')}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                errors.city ? 'border-red-500' : ''
              }`}
              id="city"
              type="text"
              placeholder="City"
            />
            {errors.city && (
              <p className="text-red-500 text-xs italic">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="state">
              State
            </label>
            <input
              {...register('state')}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                errors.state ? 'border-red-500' : ''
              }`}
              id="state"
              type="text"
              placeholder="State"
            />
            {errors.state && (
              <p className="text-red-500 text-xs italic">{errors.state.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="pin_code">
            PIN Code
          </label>
          <input
            {...register('pin_code')}
            className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
              errors.pin_code ? 'border-red-500' : ''
            }`}
            id="pin_code"
            type="text"
            placeholder="PIN Code"
          />
          {errors.pin_code && (
            <p className="text-red-500 text-xs italic">{errors.pin_code.message}</p>
          )}
        </div>

        <div className="flex space-x-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
          >
            {loading ? 'Saving...' : isEdit ? 'Update Address' : 'Add Address'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddressForm;