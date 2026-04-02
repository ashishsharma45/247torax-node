import React, { memo, useMemo } from 'react';
import { Button } from 'react-bootstrap';

import { useRequest } from '@/components/App';
import Modal from '@/components/Default/Modal';
import DefaultTable from '@/components/Default/Table';
import { useContainerContext } from '@/Layout/Container/context';
import { CONTACT_US_DATA, REQUEST } from '@/types/interfaces';
import { confirmDialog } from '@/utils/helpers';

const columns = [
  {
    dataField: '_id',
    text: 'ID',
    hidden: true,
  },
  {
    dataField: 'name',
    text: 'Name',
  },
  {
    dataField: 'email',
    text: 'Email',
  },
  {
    dataField: 'subject',
    text: 'Subject',
  },
  {
    dataField: 'action',
    text: 'Action',
    search: false,
  },
];

function Index() {
  const { request, loading } = useRequest();
  const { state: globalState, dispatch: globalDispatch } = useContainerContext();
  const removeContactUs = async (id: string) => {
    const confirm = await confirmDialog('Are you sure to remove Request');
    if (confirm) (await request('removeContactUs', { id: id })) as REQUEST;
  };

  const getContactUs = useMemo(
    () =>
      globalState?.getContactUs && globalState?.getContactUs?.result
        ? globalState?.getContactUs?.result?.map((contact: CONTACT_US_DATA) => ({
            ...contact,
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <Button variant="link" onClick={() => removeContactUs(contact.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                  <Button className="btn_table" variant="link" onClick={() => viewRequestDetails(contact)}>
                    <i role="button" className="fa fa-eye text-primary"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getContactUs],
  );
  const viewRequestDetails = (contact: CONTACT_US_DATA) => {
    globalDispatch({
      contact: contact,
      showRequestDetail: true,
    });
  };

  const closeModal = (key: string) => {
    globalDispatch({ ...globalState, [key]: false });
  };

  const isLoading = useMemo(() => loading?.removeContactUs_LOADING, [loading]);

  return (
    <>
      <div className={`cmnTable`}>
        <div className="cmnTableHeader">
          <div className="tableHeading row">
            <div className="col-md-8 ">
              <h2>Contact Request List</h2>
            </div>
            <div className="col-md-4 "></div>
          </div>
        </div>
        <DefaultTable
          api={{
            url: 'getContactUs',
          }}
          search={true}
          columns={columns}
          data={getContactUs}
          loading={Boolean(isLoading)}
          title="Contact Request"
        />
      </div>
      <Modal
        id={'view_modal'}
        title={'View Request Details'}
        width="50%"
        show={globalState?.showRequestDetail}
        onClose={() => closeModal('showRequestDetail')}
      >
        <div className="container">
          <div className="contact_dtl_wrap">
            <div className="left_wrap">Name</div>
            <div className="right_wrap">{globalState?.contact?.name}</div>
          </div>
          <div className="contact_dtl_wrap">
            <div className="left_wrap">Email</div>
            <div className="right_wrap">{globalState?.contact?.email}</div>
          </div>
          <div className="contact_dtl_wrap">
            <div className="left_wrap">Subject</div>
            <div className="right_wrap">{globalState?.contact?.subject}</div>
          </div>
          <div className="contact_dtl_wrap">
            <div className="left_wrap">Message</div>
            <div className="right_wrap">{globalState?.contact?.message}</div>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default memo(Index);
