import { Request, RequestHandler, Response } from 'express'
import config from '../../config'
import requireRole from '../../middleware/requireRole'
import { Role, Roles } from '../../@types/roles'

export const SUPPORT_ROLE = Roles.getRole(Role.COURTCASE_RELEASEDATE_SUPPORT)

export const PRISON_ROLES = [
  Roles.getRole(Role.COURT_CASES),
  Roles.getRole(Role.RAS_DOCUMENT_AUTO),
  Roles.getRole(Role.RELEASE_DATES_CALCULATOR),
]

const holds = (user: Express.User, role: string): boolean => (user?.roles ?? []).includes(role)

export const canOpenCourtDocuments: RequestHandler = (req, res, next) => {
  const { user } = res.locals
  if (holds(user, SUPPORT_ROLE)) return next()
  if (config.courtDocuments.openToPrisons && PRISON_ROLES.every(role => holds(user, role))) return next()
  return requireRole(SUPPORT_ROLE)(req, res, next)
}

const hasSupportRole = (user: Express.User): boolean => holds(user, SUPPORT_ROLE)

export const supportView = (req: Request, res: Response): boolean =>
  hasSupportRole(res.locals.user) && !req.session?.previewWithoutSupportRole
