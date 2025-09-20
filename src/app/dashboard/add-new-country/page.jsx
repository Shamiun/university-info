'use client'; // This page uses state and user interactions.

import { useState, useRef } from 'react';
import { useQuery, useMutation } from "convex/react";
import { api } from "@/../convex/_generated/api";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { MoreHorizontal, PlusCircle, Trash, Edit, UploadCloud, Image as ImageIcon } from "lucide-react";
import { Textarea } from '@/components/ui/textarea';

export default function Page() {
  const countries = useQuery(api.countries.getAllWithProgramCount);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const addCountry = useMutation(api.countries.addCountry);
  const deleteCountry = useMutation(api.countries.deleteCountry);

  const [newCountry, setNewCountry] = useState({ name: '', description: '', universityCount: '' });
  const [newCountryFile, setNewCountryFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef(null);
  
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [countryToDelete, setCountryToDelete] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setNewCountryFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleAddNewCountry = async (event) => {
    event.preventDefault();
    if (!newCountry.name || !newCountryFile) {
      alert("Please provide a country name and select an image.");
      return;
    }
    const postUrl = await generateUploadUrl();
    const result = await fetch(postUrl, {
      method: "POST",
      headers: { "Content-Type": newCountryFile.type },
      body: newCountryFile,
    });
    const { storageId } = await result.json();
    await addCountry({ ...newCountry, storageId });

    setNewCountry({ name: '', description: '', universityCount: '' });
    setNewCountryFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };
  
  const handleDelete = () => {
    if (!countryToDelete) return;
    deleteCountry({ id: countryToDelete._id, storageId: countryToDelete.storageId });
    setIsDeleteDialogOpen(false);
    setCountryToDelete(null);
  };

  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                  <h1 className="text-3xl font-semibold">Manage Countries</h1>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1">
                      <form onSubmit={handleAddNewCountry}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Add a New Country</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Country Name</Label>
                                    <Input id="name" placeholder="e.g., Australia" value={newCountry.name} onChange={(e) => setNewCountry({...newCountry, name: e.target.value})} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Image (for Card & Hero)</Label>
                                    <div 
                                        className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        {previewUrl ? (
                                            <img src={previewUrl} alt="Preview" className="h-full w-full object-cover rounded-lg" />
                                        ) : (
                                            <div className="flex flex-col items-center justify-center text-muted-foreground">
                                                <UploadCloud className="w-8 h-8 mb-2" />
                                                <p className="text-sm">Click to upload</p>
                                            </div>
                                        )}
                                    </div>
                                    <Input id="file-upload" ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="description">Short Description</Label>
                                    <Textarea id="description" placeholder="A short, engaging description..." value={newCountry.description} onChange={(e) => setNewCountry({...newCountry, description: e.target.value})} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="universityCount">University Count (Text)</Label>
                                    <Input id="universityCount" placeholder="e.g., 43+" value={newCountry.universityCount} onChange={(e) => setNewCountry({...newCountry, universityCount: e.target.value})} />
                                </div>
                            </CardContent>
                            <div className="p-6 pt-0">
                                <Button type="submit" className="w-full">
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add Country
                                </Button>
                            </div>
                        </Card>
                      </form>
                    </div>
                    <div className="lg:col-span-2">
                      <Card>
                          <CardHeader><CardTitle>Existing Countries</CardTitle></CardHeader>
                          <CardContent>
                              <Table>
                                  <TableHeader>
                                      <TableRow>
                                          <TableHead>Country</TableHead>
                                          <TableHead>Programs</TableHead>
                                          <TableHead><span className="sr-only">Actions</span></TableHead>
                                      </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                      {countries?.map((country) => (
                                          <TableRow key={country._id}>
                                              <TableCell className="font-medium">
                                                  <div className="flex items-center gap-3">
                                                      {country.imageUrl ? <img src={country.imageUrl} alt={country.name} className="h-10 w-10 rounded-md object-cover" /> : <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center"><ImageIcon/></div>}
                                                      <span>{country.name}</span>
                                                  </div>
                                              </TableCell>
                                              <TableCell>{country.programCount.toLocaleString()}</TableCell>
                                              <TableCell>
                                                  <DropdownMenu>
                                                      <DropdownMenuTrigger asChild><Button aria-haspopup="true" size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                      <DropdownMenuContent align="end">
                                                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                          <DropdownMenuItem className="text-red-600" onClick={() => { setCountryToDelete(country); setIsDeleteDialogOpen(true); }}>
                                                              <Trash className="mr-2 h-4 w-4" /> Delete
                                                          </DropdownMenuItem>
                                                      </DropdownMenuContent>
                                                  </DropdownMenu>
                                              </TableCell>
                                          </TableRow>
                                      ))}
                                  </TableBody>
                              </Table>
                          </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>{/* ... */}</AlertDialog>
    </SidebarProvider>
  );
}
