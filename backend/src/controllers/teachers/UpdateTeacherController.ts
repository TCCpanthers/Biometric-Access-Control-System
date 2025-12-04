/**
 * UpdateTeacherController.ts - Atualiza dados de professores
 */

import { FastifyReply, FastifyRequest } from "fastify"
import { UpdateTeacherService } from "../../services/teachers/UpdateTeacherService"

export class UpdateTeacherController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const params = request.params as { id: string }
    const body = request.body as {
      subjects?: string[]
      can_teach_fatec?: boolean
      can_teach_etec?: boolean
    }

    const teacher_id = Number.parseInt(params.id)

    if (!teacher_id || isNaN(teacher_id)) {
      return reply.status(400).send({
        error: "ID do professor inválido",
      })
    }

    try {
      const service = new UpdateTeacherService()
      const updatedTeacher = await service.execute({
        teacher_id,
        ...body,
      })

      return reply.status(200).send({
        message: "Professor atualizado com sucesso",
        updated_teacher: updatedTeacher,
      })
    } catch (error: any) {
      switch (error.message) {
        case "Professor não encontrado":
          return reply.status(404).send({
            error: "Professor não encontrado",
          })
        case "Nenhum dado válido fornecido para atualização":
          return reply.status(400).send({
            error: "Nenhum dado válido fornecido para atualização",
          })
        default:
          return reply.status(400).send({
            error: "Erro ao atualizar professor",
          })
      }
    }
  }
}

