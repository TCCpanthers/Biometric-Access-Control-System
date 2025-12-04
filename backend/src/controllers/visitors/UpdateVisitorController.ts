/**
 * UpdateVisitorController.ts - Atualiza dados de visitantes
 */

import { FastifyReply, FastifyRequest } from "fastify"
import { UpdateVisitorService } from "../../services/visitors/UpdateVisitorService"

export class UpdateVisitorController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const params = request.params as { id: string }
    const body = request.body as {
      company?: string
      visit_reason?: string
      registration_date?: string
      visit_expiry_date?: string
      responsible_employee_id?: number | null
    }

    const visitor_id = Number.parseInt(params.id)

    if (!visitor_id || isNaN(visitor_id)) {
      return reply.status(400).send({
        error: "ID do visitante inválido",
      })
    }

    try {
      const service = new UpdateVisitorService()
      const updatedVisitor = await service.execute({
        visitor_id,
        ...body,
      })

      return reply.status(200).send({
        message: "Visitante atualizado com sucesso",
        updated_visitor: updatedVisitor,
      })
    } catch (error: any) {
      switch (error.message) {
        case "Visitante não encontrado":
          return reply.status(404).send({
            error: "Visitante não encontrado",
          })
        case "Nenhum dado válido fornecido para atualização":
          return reply.status(400).send({
            error: "Nenhum dado válido fornecido para atualização",
          })
        default:
          return reply.status(400).send({
            error: "Erro ao atualizar visitante",
          })
      }
    }
  }
}

