'use client';

import React, { useCallback, useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { SentMailStatus } from '@/enums';
import { useGetAllMailHistory } from '@/apis';
import { ActionButton, AppPagination, LogoLoader } from '@/components/common';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DEFAULT_PAGE_SIZE } from '@/constants';

export const EmailHistory: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const pageNo = parseInt(searchParams.get('pageno') || '1', 10);
  const pageSize = parseInt(
    searchParams.get('pagesize') || DEFAULT_PAGE_SIZE,
    10
  );

  const [query, setQuery] = useState<any>({
    page: pageNo,
    limit: pageSize,
    where: {},
  });

  const { data, isLoading } = useGetAllMailHistory(query);

  // const statusColorMap: Record<SentMailStatus, string> = {
  //   [SentMailStatus.COMPLETED]: 'success',
  //   [SentMailStatus.SENT]: 'processing',
  //   [SentMailStatus.FAILED]: 'error',
  //   [SentMailStatus.CANCELLED]: 'warning',
  //   [SentMailStatus.DRAFT]: 'processing',
  //   [SentMailStatus.PAUSED]: 'processing',
  //   [SentMailStatus.QUEUED]: 'processing',
  //   [SentMailStatus.PROCESSING]: 'processing',
  // };

  const getStatusBadge = (status: SentMailStatus) => {
    switch (status) {
      case SentMailStatus.COMPLETED:
        return <Badge className='bg-green-500 text-white'>{status}</Badge>;
      case SentMailStatus.FAILED:
        return <Badge className='bg-red-500 text-white'>{status}</Badge>;
      case SentMailStatus.CANCELLED:
        return <Badge className='bg-yellow-500 text-white'>{status}</Badge>;
      default:
        return <Badge variant='secondary'>{status}</Badge>;
    }
  };

  useEffect(() => {
    const newQuery: any = {};

    newQuery.page = parseInt(searchParams.get('pageno') || '1', 10);
    newQuery.limit = parseInt(
      searchParams.get('pagesize') || DEFAULT_PAGE_SIZE,
      10
    );

    const filterKeys = [
      'recepitentEmail',
      'resourceName',
      'status',
      'sentTimes',
      'isOpened',
    ];

    filterKeys.forEach((key) => {
      const value = searchParams.get(key);
      if (value !== null) {
        if (key.startsWith('min') || key.startsWith('max')) {
          newQuery[key] = parseInt(value, 10);
        } else if (key.endsWith('After') || key.endsWith('Before')) {
          newQuery[key] = new Date(value).toISOString();
        } else if (key.startsWith('is') || key.startsWith('has')) {
          newQuery[key] = value === 'true';
        } else {
          newQuery[key] = value;
        }
      }
    });

    setQuery(newQuery);
  }, [searchParams]);

  // const getFilterValue = (key: string) => searchParams.get(key) || '';

  // const updateFilter = useCallback(
  //   (key: string, value: any, isMulti: boolean = false) => {
  //     const params = new URLSearchParams(searchParams.toString());

  //     if (isMulti) {
  //       params.delete(key);

  //       if (Array.isArray(value)) {
  //         value.forEach((v) => {
  //           if (v && v !== 'all') {
  //             params.append(key, v);
  //           }
  //         });
  //       } else if (value && value !== 'all') {
  //         params.append(key, value);
  //       }
  //     } else {
  //       if (value && value !== 'all') {
  //         params.set(key, value);
  //       } else {
  //         params.delete(key);
  //       }
  //     }

  //     router.push(`?${params.toString()}`);
  //   },
  //   [searchParams, router]
  // );

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  return (
    <div>
      <div className='mb-6 flex items-center gap-4'>
        <Button onClick={resetFilters}>Reset Filter</Button>
      </div>

      {isLoading ? (
        <LogoLoader />
      ) : (
        <>
          <div className='mb-[55px] overflow-x-auto rounded-md border'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className='w-[60px]'>Sl</TableHead>
                  <TableHead>Recipient</TableHead>
                  <TableHead>Resource</TableHead>
                  <TableHead>Sent Times</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Opened</TableHead>
                  <TableHead className='w-[120px]'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data?.length ? (
                  data.data.map((record, index) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        {(pageNo - 1) * pageSize + index + 1}
                      </TableCell>
                      <TableCell>{record.recepitentEmail}</TableCell>
                      <TableCell>{record.resourceName}</TableCell>
                      <TableCell>
                        {record.sentTimes?.length
                          ? dayjs(
                              record.sentTimes[record.sentTimes.length - 1]
                            ).format('MMMM DD, YYYY HH:mm')
                          : 'Not sent'}
                      </TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>
                        {record.isPredefined ? (
                          <Badge variant='secondary'>Not tracked</Badge>
                        ) : record.isOpened ? (
                          <Badge className='bg-green-500 text-white'>
                            Opened
                          </Badge>
                        ) : (
                          <Badge className='bg-red-500 text-white'>
                            Not opened
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <ActionButton.Details
                          href={`/admin/email-history/${record?.id}`}
                          disabled={record.isPredefined}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className='py-6 text-center'>
                      No data found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <AppPagination total={data?.count || 0} />
        </>
      )}
    </div>
  );
};
