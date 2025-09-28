import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setCompanies } from '@/redux/companySlice'
import axios from 'axios'

const COMPANY_API_END_POINT = 'http://localhost:8000/api/v1/company'

const useGetAllCompanies = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/get`, { withCredentials: true })
                if (res.data.success) {
                    dispatch(setCompanies(res.data.companies))
                }
            } catch (error) {
                console.log(error)
            }
        }
        fetchCompanies()
    }, [dispatch])
}

export default useGetAllCompanies
