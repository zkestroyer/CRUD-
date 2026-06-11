import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function UpdateUser() {
    const { id } = useParams();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:3001/getUser/' + id)
            .then(result => {
                setName(result.data.name);
                setEmail(result.data.email);
                setPhone(result.data.phone);
                setAddress(result.data.address);
            })
            .catch(err => console.log(err));
    }, [id]);

    const handleUpdate = (e) => {
        e.preventDefault();
        axios.put('http://localhost:3001/updateUser/' + id, { name, email, phone, address })
            .then(result => {
                console.log(result);
                navigate('/');
            })
            .catch(err => console.log(err));
    };

    return (
        <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
            <div className='w-50 bg-white rounded p-3'>
                <h2>Update User</h2>
                <form onSubmit={handleUpdate}>
                    <div className='mb-2'>
                        <label htmlFor='name'>Name</label>
                        <input type='text' id='name' placeholder='Enter Name' className='form-control'
                            value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className='mb-2'>
                        <label htmlFor='email'>Email</label>
                        <input type='email' id='email' placeholder='Enter Email' className='form-control'
                            value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='mb-2'>
                        <label htmlFor='phone'>Phone</label>
                        <input type='text' id='phone' placeholder='Enter Phone' className='form-control'
                            value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                    <div className='mb-2'>
                        <label htmlFor='address'>Address</label>
                        <input type='text' id='address' placeholder='Enter Address' className='form-control'
                            value={address} onChange={(e) => setAddress(e.target.value)} />
                    </div>
                    <button type='submit' className='btn btn-success'>Update</button>
                </form>
            </div>
        </div>
    );
}

export default UpdateUser;
