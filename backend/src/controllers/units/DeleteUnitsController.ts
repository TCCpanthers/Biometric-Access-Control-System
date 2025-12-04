/**
 * DeleteUnitsController.ts - Remove unidades
 */

import { FastifyReply, FastifyRequest } from "fastify"
import { DeleteUnitsService } from "../../services/units/DeleteUnitsService"

export class DeleteUnitsController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const params = request.params as { id: string }

    const unit_id = Number.parseInt(params.id)

    if (!unit_id || isNaN(unit_id)) {
      return reply.status(400).send({
        error: "ID da unidade inválido",
      })
    }

    try {
      const service = new DeleteUnitsService()
      const result = await service.execute(unit_id)

      return reply.status(200).send(result)
    } catch (error: any) {
      switch (error.message) {
        case "Unidade não encontrada":
          return reply.status(404).send({
            error: "Unidade não encontrada",
          })
        case "Não é possível excluir unidade com pessoas cadastradas":
          return reply.status(409).send({
            error: "Não é possível excluir unidade com pessoas cadastradas",
          })
        default:
          return reply.status(400).send({
            error: "Erro ao excluir unidade",
          })
      }
    }
  }
}

