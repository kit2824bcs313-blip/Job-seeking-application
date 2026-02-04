const axios = require('axios');

const testAPI = async () => {
    try {
        console.log('Testing Backend API directly (port 5000)...');
        const resDirect = await axios.get('http://localhost:5000/api/jobs');
        console.log(`Backend Status: ${resDirect.status}`);
        console.log(`Jobs found: ${resDirect.data.length}`);

        console.log('\nTesting Frontend Proxy (port 3000)...');
        // This might fail if the server is not reachable this way from the script,
        // but let's try.
        const resProxy = await axios.get('http://localhost:3000/api/jobs');
        console.log(`Proxy Status: ${resProxy.status}`);
        console.log(`Jobs found: ${resProxy.data.length}`);

    } catch (err) {
        console.error('Test Failed:', err.message);
        if (err.response) {
            console.error('Response Error:', err.response.data);
        }
    }
};

testAPI();
