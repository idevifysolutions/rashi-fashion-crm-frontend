import React, { useState } from 'react'
import { Button, Field, Phone, Amount, Select, Title, Table, Form, Modal } from '../components/Controls.jsx'
import { Feedback, categories } from '../pages/Floor.jsx'
const newPassword = (
  <Field
    name="password"
    type="password"
    label="New password · exactly 9 characters"
    minLength={9}
    maxLength={9}
  />
)
function PeoplePages({ data, browse }) {
  if (!data.more && !data.after && !data.lookup) return null
  return (
    <section>
      <p>Showing up to 200 accounts per page.</p>
      <form
        className="actions"
        onSubmit={(e) => {
          e.preventDefault()
          browse('find', e.currentTarget.elements.query.value.trim())
        }}
      >
        <Field name="query" label="Exact username" optional value={data.lookup} />
        <button>Find</button>
        <Button click={() => browse('first')}>First page</Button>
        {data.after && <Button click={() => browse('prev')}>Previous page</Button>}
        {data.more && <Button click={() => browse('next', data.people.at(-1).login)}>Next page</Button>}
      </form>
    </section>
  )
}
function AccountForm({ owner, data, person, run }) {
  const available = Object.keys(data.branches).filter(
    (branch) => branch === person.branch || !data.managedBranches?.includes(branch),
  )
  if (owner && !available.length)
    return <p>Every branch has an Admin. Edit or remove an existing Admin to reassign a branch.</p>
  return (
    <Form
      label={person.id ? 'Save changes' : owner ? 'Create Admin' : 'Create Enduser'}
      submit={(v) => run(person.id ? 'edit' : 'add', { ...v, id: person.id })}
    >
      <Field label="Full name" name="name" value={person.name} />
      <Phone value={person.phone} />
      {owner ? (
        <Select name="branch" label="Branch" list={available} value={person.branch} />
      ) : (
        <Select name="unit" label="Assigned unit" list={data.branches[data.u.branch]} value={person.unit} />
      )}
      {!person.id && (
        <Field name="username" label="Username" pattern="[A-Za-z][A-Za-z0-9._]{2,49}" autoComplete="off" />
      )}
      <Field
        type="password"
        name="password"
        optional={!!person.id}
        label={
          person.id
            ? 'New password · 9 characters (leave blank to keep current)'
            : 'Set password · exactly 9 characters'
        }
        minLength={9}
        maxLength={9}
        autoComplete="new-password"
      />
    </Form>
  )
}
function Directory({ data, open, run, owner = false, browse }) {
  const [add, set] = useState(data.people.length === 0 && owner && !data.lookup && !data.after)
  return (
    <>
      {owner ? (
        <nav>
          <Button style={add ? 'active' : ''} click={() => set(true)}>
            + Add Admin
          </Button>
          <Button style={add ? '' : 'active'} click={() => set(false)}>
            Remove / Manage
          </Button>
        </nav>
      ) : (
        <Title name="Unit Endusers" sub="One unit per account">
          <Button style="primary" click={() => open('add')}>
            + Add Enduser
          </Button>
        </Title>
      )}
      {!add && <PeoplePages data={data} browse={browse} />}
      {add ? (
        <AccountForm owner data={data} person={{}} run={run} />
      ) : (
        <Table
          headers={['Name', owner ? 'Branch' : 'Unit', 'Phone', 'Username', 'Actions']}
          rows={data.people.map((p) => [
            p.name,
            owner ? <strong className="branchTag">{p.branch}</strong> : p.unit,
            p.phone,
            p.login,
            <div className={owner ? 'adminActions' : 'actions'}>
              <Button click={() => open('edit', p)}>Edit</Button>
              <Button click={() => open('issueKey', p)}>Reset access</Button>
              <Button style="danger" click={() => open('remove', p)}>
                Remove
              </Button>
            </div>,
          ])}
        />
      )}
    </>
  )
}
function PhotoField({ current = '' }) {
  const [photo, update] = useState(current),
    [error, fail] = useState('')
  async function load(e) {
    const file = e.target.files[0]
    if (!file) return
    const input = e.target
    input.setCustomValidity('Processing photo…')
    try {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 8000000)
        throw Error()
      const img = await createImageBitmap(file),
        canvas = document.createElement('canvas')
      canvas.width = canvas.height = 128
      const side = Math.min(img.width, img.height)
      canvas
        .getContext('2d')
        .drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 128, 128)
      img.close()
      if (input.files[0] !== file) return
      input.setCustomValidity('')
      update(canvas.toDataURL('image/jpeg', 0.82))
      fail('')
    } catch {
      input.value = ''
      input.setCustomValidity('')
      fail('Choose a JPG, PNG or WebP image under 8 MB.')
    }
  }
  return (
    <div>
      <label>
        Unit photo (optional)
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={load} />
      </label>
      <input type="hidden" name="photo" value={photo} />
      {error && <p className="error">{error}</p>}
      {photo && (
        <div className="actions">
          <img src={photo} className="rounded-full w-16 h-16" alt="Unit preview" />
          <Button click={() => update('')}>Remove photo</Button>
        </div>
      )}
    </div>
  )
}
function Popup({ box, close, open, data, run }) {
  const { type: t, item: v } = box
  const [left, set] = useState(false)
  const owner = data.u?.role === 'superadmin'
  const titles = {
    branch: 'New branch',
    unit: 'New unit',
    profile: 'Superadmin profile',
    changePhone: 'Change registered mobile',
    sale: 'Record sale',
    release: 'Complete service',
    salesperson: v.id ? 'Edit salesperson' : 'New salesperson',
    availability: 'Availability',
    removeSalesperson: 'Remove salesperson',
    updated: 'Password updated',
    mmg: 'Manage Admins',
    edit: 'Edit ' + v.name,
    add: 'Add Enduser',
    remove: 'Remove ' + v.name + '?',
    credentials: 'Credentials ready',
    issueKey: 'Reset access',
    issued: 'Recovery key',
    verifyKey: 'Forgot password',
    reset: 'Choose a new password',
    password: 'Change password',
    intake: 'Customer Visit data',
    requirement: 'Edit requirement',
    finish: 'Customer feedback · ' + v.name,
  }
  return (
    <Modal
      title={titles[t]}
      close={close}
      wide={['mmg', 'salesperson', 'intake', 'requirement'].includes(t)}
    >
      {t === 'branch' && (
        <Form label="Create branch" submit={(values) => run(t, values)}>
          <Field label="Branch name" name="branch" maxLength={60} />
          <Field label="First unit" name="unit" maxLength={60} />
          <PhotoField />
        </Form>
      )}
      {t === 'unit' && (
        <Form label="Create unit" submit={(values) => run(t, { ...values, branch: v.branch })}>
          <p>{v.branch}</p>
          <Field label="Unit name" name="unit" maxLength={60} />
          <PhotoField />
        </Form>
      )}
      {t === 'profile' && (
        <>
          <p>
            {data.u.name} · {data.u.login}
          </p>
          <p>Registered mobile · {data.u.phone}</p>
          <div className="actions">
            <Button click={() => open('changePhone')}>Change mobile</Button>
            <Button click={() => open('password')}>Change password</Button>
          </div>
        </>
      )}
      {t === 'changePhone' && (
        <Form label="Save mobile and sign out" submit={(fields) => run(t, fields)}>
          <Field type="password" name="current" label="Current password" />
          <Phone />
        </Form>
      )}
      {t === 'salesperson' && (
        <Form label="Save salesperson" submit={(fields) => run(t, { ...fields, id: v.id })}>
          <Field label="Full name" name="name" value={v.name} />
          <Phone optional value={v.phone} />
          <Select name="unit" label="Unit" list={data.branches[data.u.branch]} value={v.unit} />
          <Amount label="Experience in years" step="1" name="years" value={v.years ?? 0} max="80" />
          <Amount
            label="Age (optional)"
            name="age"
            value={v.age ?? ''}
            optional
            step="1"
            min="1"
            max="100"
          />
          <Select
            name="expertise"
            label="Speciality"
            list={[['', 'General'], ...categories]}
            value={v.expertise}
          />
        </Form>
      )}
      {['removeSalesperson', 'availability', 'release'].includes(t) && (
        <Form label="Confirm" submit={() => run(t, { id: v.id, mode: v.manual ? 'free' : 'busy' })}>
          <p>
            {t === 'release'
              ? 'Mark ' + v.agent + ' free and keep the assignment record for feedback?'
              : t === 'availability'
                ? 'Mark ' + v.name + (v.manual ? ' available?' : ' busy with other work?')
                : 'Remove ' + v.name + ' from the active sales team?'}
          </p>
        </Form>
      )}
      {t === 'sale' && (
        <Form label="Save sale" submit={(fields) => run(t, { ...fields, id: v.id })}>
          <p>
            {v.name} · {v.agent}
          </p>
          <Amount label="Sale amount (₹)" name="sales" value={v.sales} />
          <Amount label="Gross profit (₹)" name="profit" min={undefined} value={v.profit} />
        </Form>
      )}
      {t === 'mmg' && <Directory owner data={data} open={open} run={run} />}
      {['edit', 'add'].includes(t) && <AccountForm owner={owner} data={data} person={v} run={run} />}
      {t === 'remove' && (
        <Form label="Confirm removal" submit={() => run(t, { id: v.id })}>
          <p>Access will be revoked. Historical records will remain.</p>
        </Form>
      )}
      {t === 'updated' && (
        <>
          <p>Use your new password to sign in.</p>
          <Button click={close}>Back to sign in</Button>
        </>
      )}
      {t === 'credentials' && (
        <>
          <p>Share privately. This password is shown only once.</p>
          <small>Username</small>
          <code>{v.login}</code>
          <small>Password</small>
          <code>{v.password}</code>
        </>
      )}
      {t === 'password' && (
        <Form label="Save and sign out" submit={(fields) => run(t, fields)}>
          <Field label="Current password" name="current" type="password" />
          {newPassword}
        </Form>
      )}
      {t === 'issueKey' && (
        <Form label="Generate recovery key" submit={(fields) => run(t, { ...fields, id: v.id })}>
          <p>
            Confirm the identity of {v.name} ({v.login}) before sharing a private recovery key.
          </p>
          <Field type="password" name="current" label="Your current password" />
        </Form>
      )}
      {t === 'issued' && (
        <>
          <p>Share privately with {v.login}. Valid once for 15 minutes.</p>
          <code style={{ overflowWrap: 'anywhere', userSelect: 'all' }}>{v.key}</code>
        </>
      )}
      {t === 'verifyKey' && (
        <Form label="Verify ID" submit={(fields) => run(t, fields)}>
          <Field name="login" label="Username ID" value={v.prefill} />
          <p>
            Endusers can ask their Admin for a recovery key. Admins can ask the Superadmin. Superadmin
            recovery requires the private server console.
          </p>
          <Field name="key" type="password" label="Recovery key" autoComplete="off" />
        </Form>
      )}
      {t === 'reset' && (
        <Form label="Reset password" submit={(fields) => run(t, { ...fields, login: v.login, key: v.key })}>
          <p>{v.login}</p>
          {newPassword}
          <Field name="confirm" type="password" label="Confirm new password" minLength={9} maxLength={9} />
        </Form>
      )}
      {['intake', 'requirement'].includes(t) && (
        <Form
          label={v.id ? 'Save requirement' : 'Add to queue'}
          submit={(fields) => run(t, { ...fields, id: v.id })}
        >
          <h3 className="sectionTitle">Customer details</h3>
          <Field label="Customer name *" name="name" value={v.name} />
          <Field
            label="Mobile number *"
            name="phone"
            type="tel"
            pattern="[0-9]{10}"
            inputMode="numeric"
            maxLength={10}
            value={v.phone}
          />
          {t === 'intake' && data.u.role === 'admin' ? (
            <Select label="Unit" name="unit" list={data.branches[data.u.branch]} />
          ) : (
            <Field label="Unit" readOnly value={v.unit || data.u.unit || '—'} />
          )}
          <Field label="Shop name" name="shop" optional value={v.shop} />
          <h3 className="sectionTitle">Shopping preferences</h3>
          <Select label="Requirement" name="category" value={v.category} list={categories} />
          <Amount optional label="Budget / Investment (₹)" name="budget" value={v.budget ?? ''} />
          <fieldset className="wide purpose">
            <legend>Purpose of purchase</legend>
            <div>
              {['New Shop', 'Old Shop', 'Marriage'].map((name, i) => (
                <label key={name}>
                  <input type="checkbox" name={'purpose' + i} defaultChecked={v.purposes?.includes(name)} />{' '}
                  {name}
                </label>
              ))}
            </div>
          </fieldset>
          <Field label="Special requirement" name="special" optional value={v.special} />
          <Field label="Salesperson" readOnly value={v.agent || 'Admin assigns on live floor'} />
          <h3 className="sectionTitle">Location &amp; referral</h3>
          <Field label="Address" name="address" optional value={v.address} />
          <Field label="City, area or repeat customer" name="area" optional value={v.area} />
          <Field
            label="आपको हमारी दुकान के बारे में कैसे पता चला?"
            name="source"
            list="sources"
            placeholder="Facebook, Instagram or referral"
            optional
            value={v.source}
          />
          <datalist id="sources">
            <option>Facebook</option>
            <option>Instagram</option>
            <option>Referral</option>
          </datalist>
        </Form>
      )}
      {t === 'finish' && (
        <Form label="Complete visit" submit={(fields) => run(t, { ...fields, id: v.id })}>
          <h3 className="sectionTitle">Visit outcome</h3>
          <div className="outcome">
            <input type="hidden" name="status" value={left ? 'Left without buying' : 'Purchased'} />
            {['Purchased', 'Left without buying'].map((label, i) => (
              <button key={label} type="button" aria-pressed={left === !!i} onClick={() => set(!!i)}>
                {label}
              </button>
            ))}
          </div>
          {left && <Field name="reason" label="Exit reason" />}{' '}
          {!left && data.u.role === 'admin' && (
            <>
              <Amount label="Sale amount (₹)" name="sales" />
              <Amount label="Gross profit (₹)" name="profit" min={undefined} />
            </>
          )}
          <h3 className="sectionTitle">Feedback</h3>
          <label>
            Staff notes
            <textarea name="notes" maxLength={300} />
          </label>
          <label>
            Customer feedback
            <textarea name="feedback" maxLength={300} />
          </label>
        </Form>
      )}
    </Modal>
  )
}

export { Directory, Popup }
