import {useState} from 'react'
import './App.css'
import {useNavigate} from "react-router";

function Register() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
    })
    const [response, setResponse] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setResponse('')
        if (formData.password !== formData.confirmPassword) {
            setResponse('Passwords do not match')
            setLoading(false);
            setFormData (  {
                email: '',
                password: '',
                confirmPassword: '',
                }

            )
            return;
        }

        try {
            const res = await fetch('http://localhost:8080/api/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            if (res.ok) {
                navigate('/home');
            }
            else {
                throw new Error('Помилка сервера')
            }
        } catch (error) {
            setResponse('Помилка: ' + error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="app-container">
            <div className="form-card">
                <h1 className="form-title">Реєстрація</h1>
                <form onSubmit={handleSubmit} className="form">
                    <div className="input-group">
                        <label htmlFor="email" className="label">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="input"
                            disabled={loading}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password" className="label">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="input"
                            disabled={loading}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="confirmPassword" className="label">Confirm password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className="input"
                            disabled={loading}
                        />
                    </div>

                    <button type="submit" className={`submit-btn ${loading ? 'disabled' : ''}`} disabled={loading}>
                        {loading ? 'Відправка...' : 'Відправити'}
                    </button>
                    {response && (
                        <div className={`response ${response.includes('Помилка') ? 'error' : 'success'}`}>
                            {response}
                        </div>
                    )}
                </form>
            </div>
        </div>
    )
}

export default Register