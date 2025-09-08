import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog'
import { Button } from '../button/button'

interface InformationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  productData?: {
    productName?: string
    indexLicenseType?: string
    jurisdiction?: string
    currency?: string
    investmentObjectives?: string
    amountOfIssuance?: string
    investmentManager?: string
    custodianBank?: string
    participatingDealer?: string
    benchmarkIndex?: string
    exchange?: string
    indicativeLaunchDate?: string
  }
}

export function InformationDialog({ open, onOpenChange, productData = {} }: InformationDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[800px] max-h-[80vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle className='text-xl font-semibold flex items-center gap-2'>
            <span className='text-blue-600'>ℹ</span>
            Product Information
          </DialogTitle>
        </DialogHeader>

        <div className='space-y-6'>
          <div className='grid grid-cols-1 gap-4'>
            <div className='flex items-start gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Product Name
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>
                    {productData.productName ||
                      'Reksa Dana Indeks BNI-AM IDX-PEFINDO Prime Bank ("BNI-AM IDX-PEFINDO Prime Bank")'}
                  </p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Index License Type
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>{productData.indexLicenseType || 'Reksa Dana'}</p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Jurisdiction
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>{productData.jurisdiction || 'Indonesia'}</p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Currency
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>{productData.currency || 'IDR'}</p>
                </div>
              </div>
            </div>

            <div className='flex items-start gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Investment Objectives
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>
                    {productData.investmentObjectives ||
                      'BNI-AM IDX-PEFINDO Prime Bank aims to achieve investment value growth equivalent to the performance of the IDX-PEFINDO Prime Bank index.'}
                  </p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Amount of Issuance
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>
                    <span className='font-medium'>IDR</span> {productData.amountOfIssuance || '15.000.000.000'}
                  </p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Investment Manager
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>{productData.investmentManager || 'PT BNI Asset Management'}</p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Custodian Bank
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>{productData.custodianBank || 'Standard Chartered Bank'}</p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Participating Dealer
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>{productData.participatingDealer || 'None'}</p>
                </div>
                <p className='text-xs text-gray-500 mt-1'>If there's no participating dealer, type "none" or "-"</p>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Benchmark Index
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>
                    {productData.benchmarkIndex || 'Indeks IDX-PEFINDO Prime Bank'}
                  </p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Exchange
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>{productData.exchange || 'Bursa Efek Indonesia'}</p>
                </div>
              </div>
            </div>

            <div className='flex items-center gap-6'>
              <div className='w-1/3'>
                <Label className='text-sm font-medium text-gray-600 flex items-center gap-1'>
                  <span className='text-blue-600'>ℹ</span>
                  Indicative Launch Date
                </Label>
              </div>
              <div className='w-2/3'>
                <div className='bg-gray-50 p-3 rounded border'>
                  <p className='text-sm text-gray-900'>{productData.indicativeLaunchDate || '20 December 2023'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className='flex justify-end'>
            <Button onClick={() => onOpenChange(false)}>Close</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Helper component for Label
function Label({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <label className={`text-sm font-medium text-gray-700 ${className}`}>{children}</label>
}
