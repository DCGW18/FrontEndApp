import { useEffect, useState, useContext } from 'react';
import axios from '../api/axios';
import { UserContext } from '../context/userContext';

export default function Companies() {
  const { user } = useContext(UserContext);
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await axios.get('/api/companies', {
          headers: {
            Authorization: `Bearer ${user?.token}` // si tu backend valida token
          }
        });
        setCompanies(res.data);
      } catch (err) {
        console.error('Error cargando empresas:', err);
      }
    };

    if (user?.token) {
      fetchCompanies();
    }
  }, [user]);

  return (
    <div>
      <h1>Empresas</h1>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>NIT</th>
          </tr>
        </thead>
        <tbody>
          {companies.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.nit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
