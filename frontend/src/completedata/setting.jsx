import React, { useState } from "react";
import {
  User,
  Lock,
  Bell,
  Palette,
  Settings as SettingsIcon,
  CreditCard,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// --- Reusable Sub-Components ---

// Component for a single setting option
const SettingToggle = ({ label, description, isEnabled, onToggle }) => (
  <div className="flex justify-between items-center py-4 border-b border-gray-100">
    <div>
      <h4 className="font-semibold text-gray-800">{label}</h4>
      <p className="text-sm text-gray-500 max-w-lg">{description}</p>
    </div>
    <button
      onClick={onToggle}
      className={`relative w-12 h-6 rounded-full transition-colors ${
        isEnabled ? "bg-green-500" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute left-0 top-0.5 w-5 h-5 bg-white rounded-full transition-transform shadow-md ${
          isEnabled ? "translate-x-6" : "translate-x-0.5"
        }`}
      ></span>
    </button>
  </div>
);

// Component for a setting field (e.g., changing password or name)
const SettingField = ({
  label,
  type = "text",
  placeholder,
  buttonText,
  onSave,
}) => {
  const [value, setValue] = useState("");
  return (
    <div className="py-4 border-b border-gray-100">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="flex space-x-3">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-grow p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#422ec7] focus:border-[#422ec7] outline-none"
        />
        <button
          onClick={() => onSave(value)}
          className="px-4 py-2 bg-[#422ec7] text-white font-medium rounded-lg hover:bg-[#3422a1] transition-colors disabled:bg-gray-400"
          disabled={!value}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

// --- Page Sections ---

const AccountSettings = () => (
  <div className="space-y-6">
    <h3 className="text-2xl font-bold text-gray-800">Account Profile</h3>
    <SettingField
      label="Update Full Name"
      placeholder="New Name"
      buttonText="Save Name"
      onSave={(val) => alert(`Name updated to: ${val}`)}
    />
    <SettingField
      label="Change Email Address"
      type="email"
      placeholder="new.email@example.com"
      buttonText="Save Email"
      onSave={(val) => alert(`Email updated to: ${val}`)}
    />
  </div>
);

const SecuritySettings = () => (
  <div className="space-y-6">
    <h3 className="text-2xl font-bold text-gray-800">Security & Login</h3>
    <SettingField
      label="Change Password"
      type="password"
      placeholder="Enter New Password"
      buttonText="Update Password"
      onSave={(val) => alert("Password successfully updated.")}
    />
    <SettingToggle
      label="Two-Factor Authentication (2FA)"
      description="Require a code along with your password for better security."
      isEnabled={true} // Example initial state
      onToggle={() => alert("2FA setting toggled.")}
    />
    <SettingToggle
      label="Email Alerts for New Logins"
      description="Receive an email notification whenever your account logs in from a new device."
      isEnabled={false}
      onToggle={() => alert("Login alerts toggled.")}
    />
  </div>
);

const NotificationSettings = () => (
  <div className="space-y-6">
    <h3 className="text-2xl font-bold text-gray-800">Notifications</h3>
    <SettingToggle
      label="Job Match Alerts"
      description="Get notified immediately when a new job matches your saved criteria."
      isEnabled={true}
      onToggle={() => alert("Job Match Alerts toggled.")}
    />
    <SettingToggle
      label="Weekly Newsletter"
      description="Receive our weekly email summary of career tips and market trends."
      isEnabled={false}
      onToggle={() => alert("Newsletter setting toggled.")}
    />
    <SettingToggle
      label="Company Activity"
      description="Get updates when a company you follow posts new content."
      isEnabled={true}
      onToggle={() => alert("Company Activity setting toggled.")}
    />
  </div>
);

const BillingSettings = () => (
  <div className="space-y-6">
    <h3 className="text-2xl font-bold text-gray-800">Billing & Subscription</h3>
    <p className="text-lg text-gray-600">
      You are currently on the **Pro Plan**.
    </p>
    <button className="px-5 py-2 bg-pink-500 text-white font-medium rounded-lg hover:bg-pink-600 transition-colors">
      Manage Subscription
    </button>
    <button className="ml-4 px-5 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors">
      Update Payment Method
    </button>
  </div>
);

const DangerZone = () => {
  const navigate = useNavigate()
const logout=()=>{
  if(confirm("Are want to logout")){
    localStorage.removeItem('isAuthenticated');
  navigate('/login')
  }
}

  return(
  <div className="space-y-6 p-6 border-2 border-red-200 bg-red-50 rounded-xl">
    <h3 className="text-2xl font-bold text-red-600 flex items-center">
      <Trash2 className="w-6 h-6 mr-2" />
      Danger Zone
    </h3>
    <div className="flex justify-between items-center">
      <p className="text-gray-700">
        Permanently delete your account and all associated data. This action
        cannot be undone.
      </p>
      <button
        onClick={logout
        }
        className="px-5 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
      >
        Delete Account
      </button>
    </div>
  </div>
);
}

// --- Main Settings Component ---

const Setting = () => {
  const [activeTab, setActiveTab] = useState("Account");
  const tabs = [
    { name: "Account", icon: User, component: <AccountSettings /> },
    { name: "Security", icon: Lock, component: <SecuritySettings /> },
    { name: "Notifications", icon: Bell, component: <NotificationSettings /> },
    { name: "Billing", icon: CreditCard, component: <BillingSettings /> },
    { name: "Danger Zone", icon: Trash2, component: <DangerZone /> },
  ];

  const ActiveComponent = tabs.find((tab) => tab.name === activeTab)?.component;

  return (
    <div className="flex min-h-screen">
      {/* Left Sidebar Menu (Fixed Width) */}
      <div className="w-72 bg-white p-6 shadow-xl sticky top-0 h-screen flex flex-col flex-shrink-0">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          <SettingsIcon className="w-7 h-7 text-[#422ec7] mr-2" />
          Settings
        </h2>
        <nav className="flex flex-col space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center space-x-3 p-3 rounded-xl text-lg font-medium transition-colors text-left ${
                activeTab === tab.name
                  ? "bg-[#ebf2fc] text-[#422ec7] font-semibold"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Right Content Area (Dynamic Content) */}
      <div className="flex-grow p-10 bg-[#f7f7f7]">
        <div className="bg-white p-8 rounded-2xl shadow-2xl min-h-full">
          <header className="mb-8 pb-4 border-b border-gray-200">
            <h1 className="text-4xl font-extrabold text-[#422ec7]">
              {activeTab} Settings
            </h1>
            <p className="text-gray-500 mt-1">
              Manage your {activeTab.toLowerCase()} preferences and
              configurations.
            </p>
          </header>
          {ActiveComponent}
        </div>
      </div>
    </div>
  );
};

export default Setting
