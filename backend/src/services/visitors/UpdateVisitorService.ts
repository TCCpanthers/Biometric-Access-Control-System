/**
 * UpdateVisitorService.ts - Atualiza dados de visitantes
 */

import { prisma } from "../../config/prisma"

interface UpdateVisitorRequest {
  visitor_id: number
  company?: string
  visit_reason?: string
  registration_date?: string
  visit_expiry_date?: string
  responsible_employee_id?: number | null
}

interface UpdateResult {
  id: number
  person_id: number
}

export class UpdateVisitorService {
  async execute(request: UpdateVisitorRequest): Promise<UpdateResult> {
    const visitor = await this.getVisitorById(request.visitor_id)
    
    const updateData: Record<string, any> = {}
    if (request.company !== undefined) updateData.company = request.company || null
    if (request.visit_reason !== undefined) updateData.visit_reason = request.visit_reason || null
    if (request.registration_date !== undefined && request.registration_date) {
      updateData.registration_date = new Date(request.registration_date)
    }
    if (request.visit_expiry_date !== undefined) {
      updateData.visit_expiry_date = request.visit_expiry_date && request.visit_expiry_date.trim() 
        ? new Date(request.visit_expiry_date) 
        : null
    }
    if (request.responsible_employee_id !== undefined) {
      updateData.responsible_employee_id = request.responsible_employee_id || null
    }

    if (Object.keys(updateData).length === 0) {
      throw new Error("Nenhum dado válido fornecido para atualização")
    }

    const updatedVisitor = await prisma.visitor.update({
      where: { id: visitor.id },
      data: updateData,
    })

    return {
      id: updatedVisitor.id,
      person_id: updatedVisitor.person_id,
    }
  }

  private async getVisitorById(visitorId: number) {
    const visitor = await prisma.visitor.findUnique({
      where: { id: visitorId },
    })

    if (!visitor) {
      throw new Error("Visitante não encontrado")
    }
    return visitor
  }
}

