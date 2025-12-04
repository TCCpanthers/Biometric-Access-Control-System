/**
 * CreatePersonService.ts - Serviço que cadastra pessoas (etapa 1 do fluxo multi-etapas)
 * # Pra que serve?
 * - Criar a pessoa na tabela Person apenas com dados básicos
 * - Validar CPF único antes de criar
 * Feito por: v0
 * Versão: 3.0.0
 * Data: 2025-01-22
 */

import { prisma } from "../../config/prisma"
import type { PersonType, UnitType } from "@prisma/client"
import { generateTemporaryPassword } from "../../utils/passwordGenerator"
import { sendEmail } from "../../utils/emailSender"

interface CreatePersonRequest {
  full_name: string
  birth_date: Date | null
  cpf: string
  email: string
  phone?: string
  type: PersonType
  main_unit_type: UnitType
  registration_unit_id: number
}

export class CreatePersonService {
  async execute(data: CreatePersonRequest) {
    const result = await prisma.$transaction(async (tx) => {
      // Valida se CPF já existe
      const existingPerson = await tx.person.findUnique({
        where: { cpf: data.cpf },
      })

      if (existingPerson) {
        throw new Error("CPF já cadastrado! Não pode ter duas pessoas com o mesmo CPF")
      }

      // Verifica se o email já está em uso
      if (data.email) {
        const existingEmail = await tx.person.findUnique({
          where: { email: data.email },
        })

        if (existingEmail) {
          throw new Error("E-mail já cadastrado! Use outro email")
        }
      }

      const shouldReceiveAccess = [
        "COORDINATOR",
        "INSPECTOR",
        "EMPLOYEE",
        "FUNCIONARIO",
        "INSPETOR",
        "COORDENADOR"
      ] as PersonType[]

      const temporaryPassword = shouldReceiveAccess.includes(data.type)
        ? generateTemporaryPassword()
        : null

      const person = await tx.person.create({
        data: {
          full_name: data.full_name,
          birth_date: data.birth_date,
          cpf: data.cpf,
          email: data.email,
          phone: data.phone,
          type: data.type,
          main_unit_type: data.main_unit_type,
          registration_unit_id: data.registration_unit_id,
          temporary_password: temporaryPassword,
        },
      })

      if (temporaryPassword) {
        const html = `
          <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2 style="color: #1f2937;">Bem-vindo ao Sistema Biométrico</h2>
            <p>Olá ${person.full_name},</p>
            <p>Seu acesso inicial foi criado. Use a senha temporária abaixo para entrar no sistema.</p>
            <div style="background-color: #f3f4f6; padding: 16px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #1f2937;">
              <p style="margin: 0; font-size: 18px;"><strong>Senha Temporária:</strong></p>
              <p style="margin: 5px 0 0; font-size: 24px; font-weight: bold; color: #111827;">${temporaryPassword}</p>
            </div>
            <p>Depois de entrar, vá em <strong>Configurações</strong> na rota <code>http://localhost:8080/settings</code> e escolha <strong>Redefinir Senha</strong> informando este código no campo <em>token</em> para definir sua senha definitiva.</p>
            <p>Se você perder esta senha, utilize a opção <strong>Esqueci minha senha</strong> para receber um novo código temporário.</p>
            <p>Atenciosamente,<br>Equipe de Controle de Acesso Biométrico</p>
          </div>
        `

        await sendEmail({
          to: person.email,
          subject: "Acesso inicial - Senha temporária",
          text: `Olá ${person.full_name},\n\nSua senha temporária é: ${temporaryPassword}.\nApós entrar, acesse Configurações em http://localhost:8080/settings para redefinir sua senha usando este código no campo token.`,
          html,
        })
      }

      return person
    })

    return {
      id: result.id,
      message: "Pessoa cadastrada com sucesso",
      created_at: result.id ? new Date().toISOString() : new Date().toISOString(),
      email: result.email,
      full_name: result.full_name,
      temporary_password_sent: !!result.temporary_password,
    }
  }
}
