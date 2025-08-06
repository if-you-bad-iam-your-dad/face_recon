import { useState } from 'react';
import { PencilIcon, TrashIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import DashboardLayout from '../components/Layout/DashboardLayout';

const AdminList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  // Mock admin data
  const [admins, setAdmins] = useState([
    {
      id: 1,
      name: 'John Admin',
      email: 'john@example.com',
      createdAt: '2024-01-15',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Sarah Manager',
      email: 'sarah@example.com',
      createdAt: '2024-02-10',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Mike Supervisor',
      email: 'mike@example.com',
      createdAt: '2024-03-05',
      status: 'Inactive'
    }
  ]);

  const filteredAdmins = admins.filter(admin =>
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (admin) => {
    setEditingAdmin({ ...admin });
  };

  const handleSaveEdit = () => {
    setAdmins(admins.map(admin => 
      admin.id === editingAdmin.id ? editingAdmin : admin
    ));
    setEditingAdmin(null);
  };

  const handleDelete = (adminId) => {
    setAdmins(admins.filter(admin => admin.id !== adminId));
    setShowDeleteModal(null);
  };

  const EditModal = ({ admin, onSave, onCancel, onChange }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h3 className="text-lg font-semibold mb-4">Edit Admin User</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={admin.name}
              onChange={(e) => onChange({ ...admin, name: e.target.value })}
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={admin.email}
              onChange={(e) => onChange({ ...admin, email: e.target.value })}
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={admin.status}
              onChange={(e) => onChange({ ...admin, status: e.target.value })}
              className="input-field"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 mt-6">
          <button onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
          <button onClick={onSave} className="btn-primary">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );

  const DeleteModal = ({ admin, onConfirm, onCancel }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Admin User</h3>
        <p className="text-gray-600 mb-4">
          Are you sure you want to delete <strong>{admin.name}</strong>? This action cannot be undone.
        </p>
        
        <div className="flex justify-end space-x-3">
          <button onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
          <button onClick={() => onConfirm(admin.id)} className="btn-danger">
            Delete
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin User List</h1>
            <p className="text-gray-600">Manage administrator accounts and permissions</p>
          </div>
          
          <div className="relative w-full sm:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search admins..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10 w-full sm:w-64"
            />
          </div>
        </div>

        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Admin Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created Date
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAdmins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {admin.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {admin.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          admin.status === 'Active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {admin.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(admin.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleEdit(admin)}
                          className="text-primary-600 hover:text-primary-700 p-1"
                          title="Edit"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setShowDeleteModal(admin)}
                          className="text-red-600 hover:text-red-700 p-1"
                          title="Delete"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredAdmins.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  {searchTerm ? 'No admins found matching your search.' : 'No admin users found.'}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>
              Showing {filteredAdmins.length} of {admins.length} admin users
            </span>
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <div className="w-3 h-3 bg-green-100 border border-green-200 rounded mr-1"></div>
                Active: {admins.filter(a => a.status === 'Active').length}
              </span>
              <span className="flex items-center">
                <div className="w-3 h-3 bg-red-100 border border-red-200 rounded mr-1"></div>
                Inactive: {admins.filter(a => a.status === 'Inactive').length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {editingAdmin && (
        <EditModal
          admin={editingAdmin}
          onSave={handleSaveEdit}
          onCancel={() => setEditingAdmin(null)}
          onChange={setEditingAdmin}
        />
      )}

      {showDeleteModal && (
        <DeleteModal
          admin={showDeleteModal}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(null)}
        />
      )}
    </DashboardLayout>
  );
};

export default AdminList;