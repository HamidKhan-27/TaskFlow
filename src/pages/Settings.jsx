import { useEffect, useRef, useState } from "react";
import {
  Camera,
  UserRound,
  Mail,
  CalendarDays,
  ShieldCheck,
  Save,
  LoaderCircle,
  Sun,
  Moon,
  Palette,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { uploadAvatar } from "../services/uploadAvatar";
import "./Settings.css";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

// SETTINGS COMPONENT
function Settings() {
  const { currentUser, updateUserProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const fileInputRef = useRef(null);
  const [displayName, setDisplayName] = useState(
    currentUser?.displayName || "",
  );
  const [photoURL, setPhotoURL] = useState(currentUser?.photoURL || "");
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // PREVIEW URL CLEANUP
  useEffect(() => {
    if (!photoURL.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(photoURL);
  }, [photoURL]);

  // IMAGE SELECTION
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError("Only JPG, PNG and WebP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Image size must be less than 5MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setSuccess("");
    setSelectedFile(file);
    setPhotoURL(URL.createObjectURL(file));
  };

  // SAVE PROFILE
  const handleSave = async (event) => {
    event.preventDefault();

    if (!displayName.trim()) {
      setError("Please enter your name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");
      let updatedPhotoURL = currentUser?.photoURL || "";

      if (selectedFile) {
        updatedPhotoURL = await uploadAvatar(selectedFile);
      }

      await updateUserProfile({
        displayName: displayName.trim(),
        photoURL: updatedPhotoURL,
      });

      setPhotoURL(updatedPhotoURL);
      setSelectedFile(null);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  // ACCOUNT INFORMATION
  const providerId = currentUser?.providerData?.[0]?.providerId;
  const provider =
    providerId === "password" ? "Email & Password" : providerId || "Unknown";

  const createdAt = currentUser?.metadata?.creationTime
    ? new Date(currentUser.metadata.creationTime).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Not available";

  // RENDER
  return (
    <section className="settings-page">
      {/* PAGE HEADING */}
      <div className="settings-header">
        <div>
          <span className="settings-eyebrow">PREFERENCES</span>
          <h1>Settings</h1>
          <p>Manage your profile and account information.</p>
        </div>
      </div>

      <form className="settings-content" onSubmit={handleSave}>
        {/* PROFILE INFORMATION */}
        <div className="settings-card profile-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h2>Profile Information</h2>
              <p>Update your personal details and profile photo.</p>
            </div>
          </div>

          {/* PROFILE PHOTO */}
          <div className="profile-photo-section">
            <div className="profile-photo-wrapper">
              {photoURL ? (
                <img src={photoURL} alt="Profile" className="profile-photo" />
              ) : (
                <div className="profile-photo-placeholder">
                  {displayName.charAt(0).toUpperCase() || "U"}
                </div>
              )}

              <button
                type="button"
                className="photo-edit-btn"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Change profile photo"
              >
                <Camera size={17} />
              </button>
            </div>

            <div className="profile-photo-info">
              <h3>Profile Photo</h3>
              <p>JPG, PNG or WebP. Maximum size 5MB.</p>

              <button
                type="button"
                className="change-photo-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                Change Photo
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                onChange={handleImageChange}
              />
            </div>
          </div>

          <div className="settings-divider" />

          {/* FULL NAME */}
          <div className="settings-field">
            <label htmlFor="displayName">Full Name</label>
            <div className="settings-input-wrapper">
              <UserRound size={18} />
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Enter your name"
                maxLength={50}
              />
            </div>
          </div>

          {/* FEEDBACK */}
          {error && <p className="settings-message error">{error}</p>}
          {success && <p className="settings-message success">{success}</p>}

          {/* SAVE BUTTON */}
          <div className="settings-actions">
            <button
              type="submit"
              className="save-settings-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle size={17} className="settings-spinner" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN */}

        <div className="settings-side-column">
          {/* APPEARANCE */}
          <div className="settings-card appearance-card">
            <div className="settings-card-header">
              <div className="settings-icon">
                <Palette size={20} />
              </div>

              <div>
                <h2>Appearance</h2>
                <p>Choose how TaskFlow looks on your device.</p>
              </div>
            </div>

            <div className="theme-options">
              <button
                type="button"
                className={`theme-option ${theme === "light" ? "active" : ""}`}
                onClick={() => setTheme("light")}
                aria-pressed={theme === "light"}
              >
                <Sun size={20} />

                <span>
                  <strong>Light Mode</strong>
                  <small>Soft and bright appearance</small>
                </span>

                {theme === "light" && <span className="theme-check">✓</span>}
              </button>

              <button
                type="button"
                className={`theme-option ${theme === "dark" ? "active" : ""}`}
                onClick={() => setTheme("dark")}
                aria-pressed={theme === "dark"}
              >
                <Moon size={20} />

                <span>
                  <strong>Dark Mode</strong>
                  <small>Comfortable dark appearance</small>
                </span>

                {theme === "dark" && <span className="theme-check">✓</span>}
              </button>
            </div>
          </div>

          {/* ACCOUNT INFORMATION */}
          <div className="settings-card account-card">
            <div className="settings-card-header">
              <div className="settings-icon">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h2>Account Information</h2>
                <p>Your account details and security information.</p>
              </div>
            </div>

            <div className="account-info-list">
              <div className="account-info-item">
                <div className="account-info-icon">
                  <Mail size={18} />
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>{currentUser?.email || "Not available"}</strong>
                </div>
              </div>

              <div className="account-info-item">
                <div className="account-info-icon">
                  <ShieldCheck size={18} />
                </div>

                <div>
                  <span>Sign-in Method</span>
                  <strong>{provider}</strong>
                </div>
              </div>

              <div className="account-info-item">
                <div className="account-info-icon">
                  <CalendarDays size={18} />
                </div>

                <div>
                  <span>Account Created</span>
                  <strong>{createdAt}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}

export default Settings;
