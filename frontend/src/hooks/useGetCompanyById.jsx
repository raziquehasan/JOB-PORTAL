import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/companySlice'
import axios from 'axios'

const COMPANY_API_END_POINT = 'http://localhost:8000/api/v1/company'

const useGetCompanyById = (companyId) => {
    const dispatch = useDispatch()

    useEffect(() => {
        const fetchSingleCompany = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`, { withCredentials: true })
                if (res.data.success) {
                    dispatch(setSingleCompany(res.data.company))
                }
            } catch (error) {
                console.log(error)
            }
        }
        if (companyId) {
            fetchSingleCompany()
        }
    }, [companyId, dispatch])
}

export default useGetCompanyById
