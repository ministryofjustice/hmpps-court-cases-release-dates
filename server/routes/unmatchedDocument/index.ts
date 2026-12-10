import { RequestHandler, Router } from 'express'
import UnmatchedDocumentRoutes from './UnmatchedDocumentRoutes'
import DocumentManagementService from '../../services/documentManagementService'
import asyncMiddleware from '../../middleware/asyncMiddleware'
import CourtRegisterService from '../../services/courtRegisterService'
import CourtDataIngestionService from '../../services/courtDataIngestionService'
import { canOpenCourtDocuments } from '../courtDocuments/access'

export default function Index(
  documentManagementService: DocumentManagementService,
  courtDataIngestionService: CourtDataIngestionService,
  courtRegisterService: CourtRegisterService,
): Router {
  const router = Router()
  router.use(canOpenCourtDocuments)

  const get = (path: string | string[], handler: RequestHandler) => router.get(path, asyncMiddleware(handler))

  get(
    '/',
    new UnmatchedDocumentRoutes(documentManagementService, courtDataIngestionService, courtRegisterService).documents,
  )
  get(
    ['/:documentId/download/:filename', '/:documentId/download'],
    new UnmatchedDocumentRoutes(documentManagementService, courtDataIngestionService, courtRegisterService).download,
  )

  return router
}
