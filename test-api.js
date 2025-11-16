/**
 * Frontend API Test Script
 * Run this in browser console to test signup flow
 */

async function testSignup() {
  console.log('=== Testing Signup Flow ===');
  
  const username = `testuser_${Date.now()}`;
  const password = 'TestPass123';
  
  try {
    const response = await fetch('http://localhost:3000/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password })
    });
    
    console.log('Response Status:', response.status);
    const data = await response.json();
    console.log('Response Data:', data);
    
    if (data.success && data.token) {
      localStorage.setItem('token', data.token);
      console.log('✅ Token stored in localStorage');
      return { success: true, token: data.token, user: data.user };
    } else {
      console.error('❌ Signup failed:', data.message);
      return { success: false, message: data.message };
    }
  } catch (err) {
    console.error('❌ Signup error:', err);
    return { success: false, error: err.message };
  }
}

async function testLogin(username, password) {
  console.log('=== Testing Login Flow ===');
  
  try {
    const response = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password })
    });
    
    console.log('Response Status:', response.status);
    const data = await response.json();
    console.log('Response Data:', data);
    
    if (data.success && data.token) {
      localStorage.setItem('token', data.token);
      console.log('✅ Token stored in localStorage');
      return { success: true, token: data.token, user: data.user };
    } else {
      console.error('❌ Login failed:', data.message);
      return { success: false, message: data.message };
    }
  } catch (err) {
    console.error('❌ Login error:', err);
    return { success: false, error: err.message };
  }
}

async function testMe() {
  console.log('=== Testing /me Protected Endpoint ===');
  
  const token = localStorage.getItem('token');
  if (!token) {
    console.error('❌ No token in localStorage');
    return { success: false, message: 'No token' };
  }
  
  try {
    const response = await fetch('http://localhost:3000/api/me', {
      method: 'GET',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      credentials: 'include'
    });
    
    console.log('Response Status:', response.status);
    const data = await response.json();
    console.log('Response Data:', data);
    
    if (data.success) {
      console.log('✅ Protected endpoint accessed');
      return { success: true, user: data.user };
    } else {
      console.error('❌ /me failed:', data.message);
      return { success: false, message: data.message };
    }
  } catch (err) {
    console.error('❌ /me error:', err);
    return { success: false, error: err.message };
  }
}

// Run tests
async function runAllTests() {
  console.log('🚀 Starting Frontend API Tests...\n');
  
  const signupResult = await testSignup();
  console.log('Result:', signupResult, '\n');
  
  if (signupResult.success) {
    const meResult = await testMe();
    console.log('Result:', meResult, '\n');
  }
}

// Export for use
window.testSignup = testSignup;
window.testLogin = testLogin;
window.testMe = testMe;
window.runAllTests = runAllTests;

console.log('📋 Test functions available:');
console.log('- testSignup() - Creates new user');
console.log('- testLogin(username, password) - Logs in user');
console.log('- testMe() - Tests protected endpoint');
console.log('- runAllTests() - Runs complete flow');
