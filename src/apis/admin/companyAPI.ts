import axiosInstance from '@/apis/axiosInstance'
import type { Company } from '@/types'

class CompanyAPI {
  // Get all companies
  async getCompanies(): Promise<Company[]> {
    const response = await axiosInstance.get('/companies/')
    return response.data.results || response.data
  }

  // Get company detail
  async getCompanyDetail(id: number): Promise<Company> {
    const response = await axiosInstance.get(`/companies/${id}/`)
    return response.data
  }

  // Create company
  async createCompany(data: Partial<Company>): Promise<Company> {
    const response = await axiosInstance.post('/companies/', data)
    return response.data
  }

  // Update company (PUT - replace all)
  async updateCompany(id: number, data: Partial<Company>): Promise<Company> {
    const response = await axiosInstance.put(`/companies/${id}/`, data)
    return response.data
  }

  // Patch company (PATCH - partial update)
  async patchCompany(id: number, data: Partial<Company>): Promise<Company> {
    const response = await axiosInstance.patch(`/companies/${id}/`, data)
    return response.data
  }

  // Update company modules
  async updateModules(id: number, modules: Record<string, boolean>): Promise<Company> {
    const response = await axiosInstance.patch(`/companies/${id}/modules/`, modules)
    return response.data
  }

  // Activate company
  async activateCompany(id: number): Promise<any> {
    const response = await axiosInstance.post(`/companies/${id}/activate/`)
    return response.data
  }

  // Deactivate company
  async deactivateCompany(id: number): Promise<any> {
    const response = await axiosInstance.post(`/companies/${id}/deactivate/`)
    return response.data
  }

  // Delete company
  async deleteCompany(id: number): Promise<any> {
    const response = await axiosInstance.delete(`/companies/${id}/`)
    return response.data
  }
}

export default new CompanyAPI()
