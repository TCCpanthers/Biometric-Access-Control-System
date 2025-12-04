/**
 * UpdateUnitsController.ts - Atualiza dados de unidades
 */

import { FastifyReply, FastifyRequest } from "fastify"
import { UpdateUnitsService } from "../../services/units/UpdateUnitsService"

export class UpdateUnitsController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const params = request.params as { id: string }
    const body = request.body as {
      name?: string
      unit_type?: string
      address?: string
      phone?: string
      is_extension?: boolean
    }

    const unit_id = Number.parseInt(params.id)

    if (!unit_id || isNaN(unit_id)) {
      return reply.status(400).send({
        error: "ID da unidade inválido",
      })
    }

    try {
      const service = new UpdateUnitsService()
      const updatedUnit = await service.execute({
        unit_id,
        ...body,
      })

      return reply.status(200).send({
        message: "Unidade atualizada com sucesso",
        updated_unit: updatedUnit,
      })
    } catch (error: any) {
      switch (error.message) {
        case "Unidade não encontrada":
          return reply.status(404).send({
            error: "Unidade não encontrada",
          })
        case "Nenhum dado válido fornecido para atualização":
          return reply.status(400).send({
            error: "Nenhum dado válido fornecido para atualização",
          })
        default:
          return reply.status(400).send({
            error: "Erro ao atualizar unidade",
          })
      }
    }
  }
}

