import React, { useState } from "react";

const styles: { [key: string]: React.CSSProperties } = {
  adminPage: {
    margin: 0,
    padding: 0,
    fontFamily: '"Segoe UI", Arial, sans-serif',
    background:
      'url("https://i.pinimg.com/736x/09/21/f1/0921f19836b3f5c496ae29738be98cba.jpg") no-repeat center center fixed',
    backgroundSize: "cover",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#ff4141",
  },
  loginContainer: {
    backdropFilter: "blur(8px)",
    background: "rgba(0, 0, 0, 0.55)",
    padding: "35px 25px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.7)",
    width: "350px",
    textAlign: "center",
    position: "relative",
  },
  loginBoxTitle: {
    fontSize: "24px",
    marginBottom: "20px",
    color: "#f5f5f5",
    textTransform: "uppercase" as const,
    letterSpacing: "2px",
    borderBottom: "2px solid #2088ff",
    display: "inline-block",
    paddingBottom: "5px",
  },
  inputGroup: {
    textAlign: "left" as const,
    marginBottom: "18px",
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    background: "rgba(255, 255, 255, 0.08)",
    border: "1px solid #20d663",
    borderRadius: "5px",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.3s",
  },
  forgotPassword: {
    color: "#4da3ff",
    textDecoration: "none",
    fontSize: "13px",
  },
  loginButton: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(90deg, #2088ff, #0057b3)",
    border: "none",
    borderRadius: "5px",
    color: "white",
    fontSize: "15px",
    cursor: "pointer",
    transition: "0.3s ease",
    marginTop: "10px",
  },
  otpGroup: {
    display: "flex",
    gap: "8px",
    marginBottom: "10px",
  },
  sendOtp: {
    background: "#20d663",
    border: "none",
    color: "white",
    padding: "10px 15px",
    fontSize: "13px",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "0.3s",
  },
  activeTab: {
    padding: "6px 12px",
    background: "#2088ff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  inactiveTab: {
    padding: "6px 12px",
    background: "#ccc",
    color: "#333",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

// 👇 ye prop add kiya
interface AdminLoginProps {
  onLoginSuccess: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [loginMethod, setLoginMethod] = useState<"password" | "otp">("password");

  const validateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "user" && password === "1234") {
      alert("Login Successful ✅");
      onLoginSuccess(); // ✅ parent App.tsx ko batayega
    } else {
      alert("Invalid Username or Password ❌");
    }
  };

  const sendOTP = () => {
    if (mobile.length !== 10) {
      alert("Enter a valid 10-digit mobile number 📱");
      return;
    }
    alert(`OTP sent to ${mobile}`);
  };

  const validateOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === "123456") {
      alert("OTP Login Successful ✅");
      onLoginSuccess(); // ✅ parent App.tsx ko batayega
    } else {
      alert("Invalid OTP ❌");
    }
  };

  return (
    <div style={styles.adminPage}>
      <div style={styles.loginContainer}>
        <h2 style={styles.loginBoxTitle}>Login</h2>

        {/* Toggle Buttons */}
        <div style={{ marginBottom: "15px" }}>
          <button
            onClick={() => setLoginMethod("password")}
            style={loginMethod === "password" ? styles.activeTab : styles.inactiveTab}
          >
            Username/Password
          </button>
          <button
            onClick={() => setLoginMethod("otp")}
            style={{
              ...(loginMethod === "otp" ? styles.activeTab : styles.inactiveTab),
              marginLeft: "10px",
            }}
          >
            OTP Login
          </button>
        </div>

        {/* Username + Password Login */}
        {loginMethod === "password" && (
          <form onSubmit={validateLogin}>
            <div style={styles.inputGroup}>
              <label style={{ color: "#ccc", fontSize: "14px" }}>Username / Email</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter Username or Email"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={{ color: "#ccc", fontSize: "14px" }}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                required
                style={styles.input}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "20px" }}>
              <a href="#" style={styles.forgotPassword}>
                Forgot Password?
              </a>
            </div>

            <button type="submit" style={styles.loginButton}>
              Login
            </button>
          </form>
        )}

        {/* OTP Login */}
        {loginMethod === "otp" && (
          <form onSubmit={validateOTP}>
            <div style={styles.inputGroup}>
              <label style={{ color: "#ccc", fontSize: "14px" }}>Mobile Number</label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                maxLength={10}
                placeholder="Enter Mobile Number"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.otpGroup}>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                placeholder="Enter OTP"
                style={styles.input}
              />
              <button type="button" style={styles.sendOtp} onClick={sendOTP}>
                Send OTP
              </button>
            </div>

            <button type="submit" style={styles.loginButton}>
              Login with OTP
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
